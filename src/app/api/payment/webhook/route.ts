import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Helper to create a Supabase client using service role key to bypass RLS for callbacks
const getAdminClient = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Missing Supabase admin environment variables (NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY).");
  }
  return createClient(supabaseUrl, serviceRoleKey);
};

export async function POST(req: NextRequest) {
  try {
    // SSLCOMMERZ / aamarpay send POST notifications as application/x-www-form-urlencoded
    const formData = await req.formData();
    
    // Parse values supporting both SSLCOMMERZ and aamarpay structures
    const rawStatus = (formData.get("status") || formData.get("pay_status")) as string;
    const transactionId = (formData.get("tran_id") || formData.get("mer_txnid")) as string;
    const amountStr = (formData.get("amount") || formData.get("store_amount")) as string;
    const currency = (formData.get("currency") || "BDT") as string;
    const userId = (formData.get("value_a") || formData.get("opt_a") || formData.get("state")) as string;
    
    const amount = parseFloat(amountStr || "0");
    const isPaymentValid = rawStatus === "VALID" || rawStatus === "Successful" || rawStatus === "VALIDATED";
    const provider = formData.has("mer_txnid") || formData.has("pay_status") ? "AAMARPAY" : "SSLCOMMERZ";

    // Validate minimum required payload parameters
    if (!transactionId) {
      console.warn("Webhook invocation missing transaction ID (tran_id or mer_txnid).");
      return NextResponse.json({ error: "Missing transaction ID." }, { status: 400 });
    }

    if (!userId) {
      console.warn(`Webhook transaction ${transactionId} is missing target user ID (value_a or opt_a).`);
      return NextResponse.json({ error: "Missing user ID (value_a/opt_a)." }, { status: 400 });
    }

    const supabaseAdmin = getAdminClient();
    const paymentStatus = isPaymentValid ? "VALID" : "FAILED";

    // 1. Log transaction in payments table (insert or update on transaction_id conflict)
    const { error: paymentError } = await supabaseAdmin
      .from("payments")
      .upsert({
        user_id: userId,
        transaction_id: transactionId,
        amount: amount,
        currency: currency,
        status: paymentStatus,
        provider: provider,
        updated_at: new Date().toISOString()
      }, { onConflict: "transaction_id" });

    if (paymentError) {
      console.error("Failed to log payment transaction inside database:", paymentError);
      return NextResponse.json({ error: "Database error logging transaction logs." }, { status: 500 });
    }

    // 2. If verified as VALID, upgrade user.is_premium to true
    if (isPaymentValid) {
      const { error: profileError } = await supabaseAdmin
        .from("profiles")
        .update({ is_premium: true })
        .eq("id", userId);

      if (profileError) {
        console.error(`Failed to update profile ${userId} status to premium:`, profileError);
        return NextResponse.json({ error: "Database error upgrading user profile state." }, { status: 500 });
      }

      console.log(`Successfully upgraded user ${userId} to premium via ${provider} transaction ${transactionId}.`);
    } else {
      console.log(`Payment transaction ${transactionId} logged with non-success state: ${paymentStatus}. Premium access not updated.`);
    }

    return NextResponse.json({
      message: "Webhook processed successfully.",
      transactionId,
      status: paymentStatus,
      userId
    });
  } catch (error: any) {
    console.error("Webhook processing failed with exception:", error);
    return NextResponse.json({ error: error?.message || "Internal server error." }, { status: 500 });
  }
}
