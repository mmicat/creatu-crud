import { createClient } from '@supabase/supabase-js'

const URL = 'https://dqilemoeadyqfmdnlphk.supabase.co'
const API_KEY = 'sb_publishable_GVIvJw2xPxZDeLi0UfEZQg_IdNHMBAd'

export const supabase = createClient(URL, API_KEY)
