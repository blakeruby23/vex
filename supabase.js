const SUPABASE_URL = "https://ebbiqjlybwzorrsilfbc.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImViYmlxamx5Ynd6b3Jyc2lsZmJjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg3Mzc5MTMsImV4cCI6MjExNDMxMzkxM30.sge7OgFdjBGu5PRcP8MspTG1NN4lDCWx3bzoGLVYWns";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
