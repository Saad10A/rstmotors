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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      cars: {
        Row: {
          acceleration: string | null
          body_colour: string | null
          body_type: string | null
          created_at: string
          description: string | null
          doors: number | null
          emission_class: string | null
          engine: string | null
          fuel_type: string | null
          gearbox: string | null
          id: string
          images: string[] | null
          is_featured: boolean | null
          is_sold: boolean | null
          keys: number | null
          mileage: number | null
          mot_valid_until: string | null
          owners: number | null
          power: string | null
          price: number
          registration_plate: string | null
          registration_year: number | null
          seats: number | null
          seller_location: string | null
          seller_name: string | null
          seller_phone: string | null
          service_history: string | null
          subtitle: string | null
          title: string
          updated_at: string
        }
        Insert: {
          acceleration?: string | null
          body_colour?: string | null
          body_type?: string | null
          created_at?: string
          description?: string | null
          doors?: number | null
          emission_class?: string | null
          engine?: string | null
          fuel_type?: string | null
          gearbox?: string | null
          id?: string
          images?: string[] | null
          is_featured?: boolean | null
          is_sold?: boolean | null
          keys?: number | null
          mileage?: number | null
          mot_valid_until?: string | null
          owners?: number | null
          power?: string | null
          price: number
          registration_plate?: string | null
          registration_year?: number | null
          seats?: number | null
          seller_location?: string | null
          seller_name?: string | null
          seller_phone?: string | null
          service_history?: string | null
          subtitle?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          acceleration?: string | null
          body_colour?: string | null
          body_type?: string | null
          created_at?: string
          description?: string | null
          doors?: number | null
          emission_class?: string | null
          engine?: string | null
          fuel_type?: string | null
          gearbox?: string | null
          id?: string
          images?: string[] | null
          is_featured?: boolean | null
          is_sold?: boolean | null
          keys?: number | null
          mileage?: number | null
          mot_valid_until?: string | null
          owners?: number | null
          power?: string | null
          price?: number
          registration_plate?: string | null
          registration_year?: number | null
          seats?: number | null
          seller_location?: string | null
          seller_name?: string | null
          seller_phone?: string | null
          service_history?: string | null
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      cars_public: {
        Row: {
          acceleration: string | null
          body_colour: string | null
          body_type: string | null
          created_at: string | null
          description: string | null
          doors: number | null
          emission_class: string | null
          engine: string | null
          fuel_type: string | null
          gearbox: string | null
          id: string | null
          images: string[] | null
          is_featured: boolean | null
          is_sold: boolean | null
          keys: number | null
          mileage: number | null
          mot_valid_until: string | null
          owners: number | null
          power: string | null
          price: number | null
          registration_year: number | null
          seats: number | null
          seller_location: string | null
          service_history: string | null
          subtitle: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          acceleration?: string | null
          body_colour?: string | null
          body_type?: string | null
          created_at?: string | null
          description?: string | null
          doors?: number | null
          emission_class?: string | null
          engine?: string | null
          fuel_type?: string | null
          gearbox?: string | null
          id?: string | null
          images?: string[] | null
          is_featured?: boolean | null
          is_sold?: boolean | null
          keys?: number | null
          mileage?: number | null
          mot_valid_until?: string | null
          owners?: number | null
          power?: string | null
          price?: number | null
          registration_year?: number | null
          seats?: number | null
          seller_location?: string | null
          service_history?: string | null
          subtitle?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          acceleration?: string | null
          body_colour?: string | null
          body_type?: string | null
          created_at?: string | null
          description?: string | null
          doors?: number | null
          emission_class?: string | null
          engine?: string | null
          fuel_type?: string | null
          gearbox?: string | null
          id?: string | null
          images?: string[] | null
          is_featured?: boolean | null
          is_sold?: boolean | null
          keys?: number | null
          mileage?: number | null
          mot_valid_until?: string | null
          owners?: number | null
          power?: string | null
          price?: number | null
          registration_year?: number | null
          seats?: number | null
          seller_location?: string | null
          service_history?: string | null
          subtitle?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
