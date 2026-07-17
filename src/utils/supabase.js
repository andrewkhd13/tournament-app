import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://nlmcywfgeuxsfjufmmdg.supabase.co'
const SUPABASE_KEY = 'sb_publishable_JyFtWYJq5VlqB-TgXzLuDw_s_OeFzdu'

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)
