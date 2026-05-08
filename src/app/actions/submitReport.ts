'use server';

import { supabase } from '@/lib/supabaseServer';

export async function submitReport(formData: {
  dormBlock: string;
  incidentDate: string;
  description: string;
  codeWord: string;
}) {
  try {
    const { data, error } = await supabase
      .from('reports')
      .insert([
        {
          dorm_block: formData.dormBlock,
          incident_date: formData.incidentDate,
          description: formData.description,
          code_word: formData.codeWord,
          status: 'new',
        },
      ])
      .select();

    if (error) {
      console.error('Supabase error:', error);
      return {
        success: false,
        error: error.message || 'Failed to submit report',
      };
    }

    return {
      success: true,
      data: data,
    };
  } catch (error) {
    console.error('Submit report error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred',
    };
  }
}
