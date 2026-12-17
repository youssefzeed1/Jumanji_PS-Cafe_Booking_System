/**
 * Hand-written types matching supabase/migrations/0001_init.sql.
 * Once the project is linked to a live Supabase instance, this file
 * can be regenerated with `supabase gen types typescript`.
 */

export type RoomType = "standard" | "vip" | "streaming";
export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed" | "no_show";
export type UserRole = "customer" | "staff" | "admin";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          phone: string | null;
          role: UserRole;
          preferred_locale: "en" | "ar";
          created_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          phone?: string | null;
          role?: UserRole;
          preferred_locale?: "en" | "ar";
          created_at?: string;
        };
        Update: {
          full_name?: string | null;
          phone?: string | null;
          role?: UserRole;
          preferred_locale?: "en" | "ar";
        };
        Relationships: [];
      };
      rooms: {
        Row: {
          id: string;
          name: string;
          room_type: RoomType;
          capacity: number;
          hourly_rate: number;
          console_count: number;
          description: string | null;
          image_url: string | null;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          room_type: RoomType;
          capacity: number;
          hourly_rate: number;
          console_count?: number;
          description?: string | null;
          image_url?: string | null;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          name?: string;
          room_type?: RoomType;
          capacity?: number;
          hourly_rate?: number;
          console_count?: number;
          description?: string | null;
          image_url?: string | null;
          is_active?: boolean;
        };
        Relationships: [];
      };
      bookings: {
        Row: {
          id: string;
          room_id: string;
          user_id: string;
          starts_at: string;
          ends_at: string;
          status: BookingStatus;
          total_price: number;
          guest_count: number;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          room_id: string;
          user_id: string;
          starts_at: string;
          ends_at: string;
          status?: BookingStatus;
          total_price: number;
          guest_count?: number;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          room_id?: string;
          starts_at?: string;
          ends_at?: string;
          status?: BookingStatus;
          total_price?: number;
          guest_count?: number;
          notes?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "bookings_room_id_fkey";
            columns: ["room_id"];
            referencedRelation: "rooms";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      room_type: RoomType;
      booking_status: BookingStatus;
      user_role: UserRole;
    };
    CompositeTypes: Record<string, never>;
  };
}
