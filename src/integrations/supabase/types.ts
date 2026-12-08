export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      agent_messages: {
        Row: {
          assistant_message: string
          created_at: string
          id: number
          ip_hash: string
          message_index: number
          session_id: string
          user_message: string
        }
        ComputedFields: never
        Insert: {
          assistant_message: string
          created_at?: string
          id?: never
          ip_hash?: string
          message_index?: number
          session_id: string
          user_message: string
        }
        Update: {
          assistant_message?: string
          created_at?: string
          id?: never
          ip_hash?: string
          message_index?: number
          session_id?: string
          user_message?: string
        }
        Relationships: []
      }
      demo_conversations: {
        Row: {
          agent_type: string
          assistant_message: string
          created_at: string
          id: number
          ip_hash: string
          message_index: number
          session_id: string
          user_message: string
        }
        ComputedFields: never
        Insert: {
          agent_type: string
          assistant_message: string
          created_at?: string
          id?: never
          ip_hash: string
          message_index: number
          session_id: string
          user_message: string
        }
        Update: {
          agent_type?: string
          assistant_message?: string
          created_at?: string
          id?: never
          ip_hash?: string
          message_index?: number
          session_id?: string
          user_message?: string
        }
        Relationships: []
      }
      demo_sms: {
        Row: {
          created_at: string
          id: number
          ip_hash: string
          phone_e164: string
          session_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          ip_hash?: string
          phone_e164: string
          session_id: string
          status: string
        }
        Update: {
          created_at?: string
          id?: never
          ip_hash?: string
          phone_e164?: string
          session_id?: string
          status?: string
        }
        Relationships: []
      }
      diagnosticos: {
        Row: {
          answers: NonNullable<Json>
          attempt_id: string
          band: string | null
          click_source: string | null
          context: NonNullable<Json>
          coverage: number
          created_at: string
          entry: string
          gaps: string[]
          id: number
          ip_hash: string
          landing_path: string | null
          lang: string
          not_applicable: string[]
          partial: boolean
          raw_score: number
          referrer: string | null
          score: number | null
          unknown: string[]
          updated_at: string
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          version: string
          vertical: string
        }
        ComputedFields: never
        Insert: {
          answers: NonNullable<Json>
          attempt_id: string
          band?: string | null
          click_source?: string | null
          context?: NonNullable<Json>
          coverage: number
          created_at?: string
          entry?: string
          gaps?: string[]
          id?: never
          ip_hash?: string
          landing_path?: string | null
          lang?: string
          not_applicable?: string[]
          partial?: boolean
          raw_score: number
          referrer?: string | null
          score?: number | null
          unknown?: string[]
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          version: string
          vertical: string
        }
        Update: {
          answers?: NonNullable<Json>
          attempt_id?: string
          band?: string | null
          click_source?: string | null
          context?: NonNullable<Json>
          coverage?: number
          created_at?: string
          entry?: string
          gaps?: string[]
          id?: never
          ip_hash?: string
          landing_path?: string | null
          lang?: string
          not_applicable?: string[]
          partial?: boolean
          raw_score?: number
          referrer?: string | null
          score?: number | null
          unknown?: string[]
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          version?: string
          vertical?: string
        }
        Relationships: []
      }
      hubspot_delivery_lock: {
        Row: {
          expires_at: string
          id: boolean
          token: string
        }
        ComputedFields: never
        Insert: {
          expires_at: string
          id?: boolean
          token: string
        }
        Update: {
          expires_at?: string
          id?: boolean
          token?: string
        }
        Relationships: []
      }
      hubspot_identity_map: {
        Row: {
          ambiguous: boolean
          contact_id: string
          identity_hash: string
        }
        ComputedFields: never
        Insert: {
          ambiguous?: boolean
          contact_id: string
          identity_hash: string
        }
        Update: {
          ambiguous?: boolean
          contact_id?: string
          identity_hash?: string
        }
        Relationships: []
      }
      hubspot_lead_sync: {
        Row: {
          attempts: number
          contact_id: string | null
          last_error: string | null
          lead_id: number
          lock_token: string | null
          note_id: string | null
          stage: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          contact_id?: string | null
          last_error?: string | null
          lead_id: number
          lock_token?: string | null
          note_id?: string | null
          stage?: string
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          contact_id?: string | null
          last_error?: string | null
          lead_id?: number
          lock_token?: string | null
          note_id?: string | null
          stage?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hubspot_lead_sync_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: true
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          budget: string | null
          capture_id: string | null
          company: string | null
          created_at: string
          email: string | null
          id: number
          ip_hash: string
          message: string | null
          name: string
          path: string | null
          phone: string | null
          service: string | null
          session_id: string | null
          source: string
          status: string
          transcript: string | null
        }
        ComputedFields: never
        Insert: {
          budget?: string | null
          capture_id?: string | null
          company?: string | null
          created_at?: string
          email?: string | null
          id?: never
          ip_hash?: string
          message?: string | null
          name: string
          path?: string | null
          phone?: string | null
          service?: string | null
          session_id?: string | null
          source: string
          status?: string
          transcript?: string | null
        }
        Update: {
          budget?: string | null
          capture_id?: string | null
          company?: string | null
          created_at?: string
          email?: string | null
          id?: never
          ip_hash?: string
          message?: string | null
          name?: string
          path?: string | null
          phone?: string | null
          service?: string | null
          session_id?: string | null
          source?: string
          status?: string
          transcript?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_hubspot_lead: {
        Args: { p_lead_id: number; p_token: string }
        Returns: Json
      }
      remember_hubspot_identity: {
        Args: { p_contact_id: string; p_hash: string }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
