import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://pxflgradamirzaxmafqj.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB4ZmxncmFkYW1pcnpheG1hZnFqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwNTk5NTksImV4cCI6MjA3OTYzNTk1OX0.HNfh4ePsALzaTBdQ798eMxpI1OBuMfAlgL2tHd2eUn8";

export const supabase = createClient(supabaseUrl, supabaseKey);
