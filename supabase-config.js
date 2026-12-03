window.SHOP_SUPABASE_URL = "https://sjwsbszdxiobypqblnar.supabase.co";
window.SHOP_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Jg-LJ-i0Wqo7GAjif_FSRQ_-qEGWtPe";
window.shopSupabaseConfigured = Boolean(
  window.SHOP_SUPABASE_URL.startsWith("https://") &&
  !window.SHOP_SUPABASE_URL.includes("YOUR_") &&
  window.SHOP_SUPABASE_PUBLISHABLE_KEY &&
  !window.SHOP_SUPABASE_PUBLISHABLE_KEY.includes("YOUR_")
);
window.shopSupabase = null;

if (
  window.shopSupabaseConfigured &&
  window.supabase &&
  typeof window.supabase.createClient === "function"
) {
  window.shopSupabase = window.supabase.createClient(
    window.SHOP_SUPABASE_URL,
    window.SHOP_SUPABASE_PUBLISHABLE_KEY
  );
}
