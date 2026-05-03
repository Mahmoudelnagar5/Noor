import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://thzwszzflpgvyezcbojo.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRoendzenpmbHBndnllemNib2pvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0NzYyMDUsImV4cCI6MjA5MzA1MjIwNX0.Qk_65PObDi3wutyH-u-_9ShcT1aQmtzhWmoK0YDzaNQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
