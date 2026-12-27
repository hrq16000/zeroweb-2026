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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      analytics_events: {
        Row: {
          created_at: string
          cta_variant: string | null
          device_type: string | null
          event_name: string
          hero_variant: string | null
          id: string
          location: string | null
          metadata_json: Json | null
          page: string | null
          path: string | null
          portal_id: string | null
          referrer: string | null
          session_id: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cta_variant?: string | null
          device_type?: string | null
          event_name: string
          hero_variant?: string | null
          id?: string
          location?: string | null
          metadata_json?: Json | null
          page?: string | null
          path?: string | null
          portal_id?: string | null
          referrer?: string | null
          session_id?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          visitor_id?: string | null
        }
        Update: {
          created_at?: string
          cta_variant?: string | null
          device_type?: string | null
          event_name?: string
          hero_variant?: string | null
          id?: string
          location?: string | null
          metadata_json?: Json | null
          page?: string | null
          path?: string | null
          portal_id?: string | null
          referrer?: string | null
          session_id?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          visitor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "analytics_events_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "analytics_events_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      anomaly_alerts: {
        Row: {
          channel: string | null
          created_at: string
          id: string
          kind: string
          message: string | null
          payload: NonNullable<Json>
          sent_at: string | null
          severity: string
          status: string
          threshold: number | null
          value: number | null
          zscore: number | null
        }
        ComputedFields: never
        Insert: {
          channel?: string | null
          created_at?: string
          id?: string
          kind: string
          message?: string | null
          payload?: NonNullable<Json>
          sent_at?: string | null
          severity?: string
          status?: string
          threshold?: number | null
          value?: number | null
          zscore?: number | null
        }
        Update: {
          channel?: string | null
          created_at?: string
          id?: string
          kind?: string
          message?: string | null
          payload?: NonNullable<Json>
          sent_at?: string | null
          severity?: string
          status?: string
          threshold?: number | null
          value?: number | null
          zscore?: number | null
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          description: string | null
          is_critical: boolean
          is_secret: boolean
          key: string
          updated_at: string
          updated_by: string | null
          value: string | null
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          is_critical?: boolean
          is_secret?: boolean
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: string | null
        }
        Update: {
          description?: string | null
          is_critical?: boolean
          is_secret?: boolean
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: string | null
        }
        Relationships: []
      }
      app_settings_history: {
        Row: {
          action: string
          changed_at: string
          changed_by: string | null
          id: string
          key: string
          new_value: string | null
          old_value: string | null
          reason: string | null
          rolled_back_from_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          changed_at?: string
          changed_by?: string | null
          id?: string
          key: string
          new_value?: string | null
          old_value?: string | null
          reason?: string | null
          rolled_back_from_id?: string | null
        }
        Update: {
          action?: string
          changed_at?: string
          changed_by?: string | null
          id?: string
          key?: string
          new_value?: string | null
          old_value?: string | null
          reason?: string | null
          rolled_back_from_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "app_settings_history_rolled_back_from_id_fkey"
            columns: ["rolled_back_from_id"]
            isOneToOne: false
            referencedRelation: "app_settings_history"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          entity: string | null
          entity_id: string | null
          id: string
          meta: Json | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          entity?: string | null
          entity_id?: string | null
          id?: string
          meta?: Json | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          entity?: string | null
          entity_id?: string | null
          id?: string
          meta?: Json | null
        }
        Relationships: []
      }
      bi_snapshots: {
        Row: {
          created_at: string
          ecosystem_id: string | null
          id: string
          kpis: NonNullable<Json>
          portal_id: string | null
          scope: string
          snapshot_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ecosystem_id?: string | null
          id?: string
          kpis?: NonNullable<Json>
          portal_id?: string | null
          scope?: string
          snapshot_date?: string
        }
        Update: {
          created_at?: string
          ecosystem_id?: string | null
          id?: string
          kpis?: NonNullable<Json>
          portal_id?: string | null
          scope?: string
          snapshot_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "bi_snapshots_ecosystem_id_fkey"
            columns: ["ecosystem_id"]
            isOneToOne: false
            referencedRelation: "ecosystems"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bi_snapshots_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "bi_snapshots_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      blocked_asns: {
        Row: {
          asn: string
          category: string
          created_at: string
          enabled: boolean
          org: string
          reason: string
        }
        ComputedFields: never
        Insert: {
          asn: string
          category?: string
          created_at?: string
          enabled?: boolean
          org: string
          reason?: string
        }
        Update: {
          asn?: string
          category?: string
          created_at?: string
          enabled?: boolean
          org?: string
          reason?: string
        }
        Relationships: []
      }
      blog_seo_overrides: {
        Row: {
          created_at: string
          description: string | null
          schema_extra: Json | null
          slug: string
          title: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          schema_extra?: Json | null
          slug: string
          title?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          schema_extra?: Json | null
          slug?: string
          title?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      break_glass_grants: {
        Row: {
          expires_at: string
          granted_at: string
          id: string
          reason: string
          revealed_at: string | null
          revoked_at: string | null
          setting_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          expires_at: string
          granted_at?: string
          id?: string
          reason: string
          revealed_at?: string | null
          revoked_at?: string | null
          setting_key: string
          user_id: string
        }
        Update: {
          expires_at?: string
          granted_at?: string
          id?: string
          reason?: string
          revealed_at?: string | null
          revoked_at?: string | null
          setting_key?: string
          user_id?: string
        }
        Relationships: []
      }
      campaigns: {
        Row: {
          budget_monthly: number | null
          cpa_target: number | null
          created_at: string
          id: string
          landing_page: string | null
          name: string
          notes: string | null
          platform: string
          roas_target: number | null
          slug: string
          status: string
          updated_at: string
          utm_campaign: string | null
        }
        ComputedFields: never
        Insert: {
          budget_monthly?: number | null
          cpa_target?: number | null
          created_at?: string
          id?: string
          landing_page?: string | null
          name: string
          notes?: string | null
          platform?: string
          roas_target?: number | null
          slug: string
          status?: string
          updated_at?: string
          utm_campaign?: string | null
        }
        Update: {
          budget_monthly?: number | null
          cpa_target?: number | null
          created_at?: string
          id?: string
          landing_page?: string | null
          name?: string
          notes?: string | null
          platform?: string
          roas_target?: number | null
          slug?: string
          status?: string
          updated_at?: string
          utm_campaign?: string | null
        }
        Relationships: []
      }
      cart_funnel_progress: {
        Row: {
          cart_snapshot: NonNullable<Json>
          created_at: string
          id: string
          metadata: NonNullable<Json>
          payment_channel: Database["public"]["Enums"]["cart_payment_channel"]
          payment_ref: string | null
          payment_status: Database["public"]["Enums"]["cart_payment_status"]
          session_key: string
          step: string
          total_amount: number | null
          updated_at: string
          user_id: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          cart_snapshot?: NonNullable<Json>
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          payment_channel?: Database["public"]["Enums"]["cart_payment_channel"]
          payment_ref?: string | null
          payment_status?: Database["public"]["Enums"]["cart_payment_status"]
          session_key: string
          step?: string
          total_amount?: number | null
          updated_at?: string
          user_id?: string | null
          visitor_id?: string | null
        }
        Update: {
          cart_snapshot?: NonNullable<Json>
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          payment_channel?: Database["public"]["Enums"]["cart_payment_channel"]
          payment_ref?: string | null
          payment_status?: Database["public"]["Enums"]["cart_payment_status"]
          session_key?: string
          step?: string
          total_amount?: number | null
          updated_at?: string
          user_id?: string | null
          visitor_id?: string | null
        }
        Relationships: []
      }
      commission_rules: {
        Row: {
          active: boolean
          created_at: string
          id: string
          kind_target: Database["public"]["Enums"]["partner_kind"] | null
          notes: string | null
          partner_id: string | null
          recurrence_months: number | null
          scope_category: string | null
          scope_product: string | null
          type: Database["public"]["Enums"]["commission_type"]
          updated_at: string
          value: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          kind_target?: Database["public"]["Enums"]["partner_kind"] | null
          notes?: string | null
          partner_id?: string | null
          recurrence_months?: number | null
          scope_category?: string | null
          scope_product?: string | null
          type: Database["public"]["Enums"]["commission_type"]
          updated_at?: string
          value: number
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          kind_target?: Database["public"]["Enums"]["partner_kind"] | null
          notes?: string | null
          partner_id?: string | null
          recurrence_months?: number | null
          scope_category?: string | null
          scope_product?: string | null
          type?: Database["public"]["Enums"]["commission_type"]
          updated_at?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "commission_rules_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_ranking_30d"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "commission_rules_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      companies: {
        Row: {
          categories: string[]
          city: string | null
          cnpj: string | null
          cover_url: string | null
          created_at: string
          description: string | null
          email: string | null
          id: string
          legal_name: string | null
          logo_url: string | null
          phone: string | null
          rating_avg: number
          rating_count: number
          service_regions: string[]
          slug: string
          social: NonNullable<Json>
          state: string | null
          status: string
          trade_name: string
          updated_at: string
          user_id: string | null
          verified: boolean
          views_count: number
          website: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          categories?: string[]
          city?: string | null
          cnpj?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          id?: string
          legal_name?: string | null
          logo_url?: string | null
          phone?: string | null
          rating_avg?: number
          rating_count?: number
          service_regions?: string[]
          slug: string
          social?: NonNullable<Json>
          state?: string | null
          status?: string
          trade_name: string
          updated_at?: string
          user_id?: string | null
          verified?: boolean
          views_count?: number
          website?: string | null
          whatsapp?: string | null
        }
        Update: {
          categories?: string[]
          city?: string | null
          cnpj?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          id?: string
          legal_name?: string | null
          logo_url?: string | null
          phone?: string | null
          rating_avg?: number
          rating_count?: number
          service_regions?: string[]
          slug?: string
          social?: NonNullable<Json>
          state?: string | null
          status?: string
          trade_name?: string
          updated_at?: string
          user_id?: string | null
          verified?: boolean
          views_count?: number
          website?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      company_categories: {
        Row: {
          category_id: string
          company_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          company_id: string
        }
        Update: {
          category_id?: string
          company_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_categories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "mk_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_categories_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_categories_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies_public"
            referencedColumns: ["id"]
          },
        ]
      }
      consent_audit_log: {
        Row: {
          ad_storage: string | null
          analytics_storage: string | null
          created_at: string
          decision: string
          id: string
          ip_hash: string | null
          meta: NonNullable<Json>
          path: string | null
          source: string
          user_agent: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          ad_storage?: string | null
          analytics_storage?: string | null
          created_at?: string
          decision: string
          id?: string
          ip_hash?: string | null
          meta?: NonNullable<Json>
          path?: string | null
          source?: string
          user_agent?: string | null
          visitor_id?: string | null
        }
        Update: {
          ad_storage?: string | null
          analytics_storage?: string | null
          created_at?: string
          decision?: string
          id?: string
          ip_hash?: string | null
          meta?: NonNullable<Json>
          path?: string | null
          source?: string
          user_agent?: string | null
          visitor_id?: string | null
        }
        Relationships: []
      }
      content_metrics: {
        Row: {
          clicks: number | null
          cluster_slug: string
          conversions: number | null
          ctr: number | null
          id: string
          impressions: number | null
          position: number | null
          recorded_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          clicks?: number | null
          cluster_slug: string
          conversions?: number | null
          ctr?: number | null
          id?: string
          impressions?: number | null
          position?: number | null
          recorded_at?: string
          url: string
        }
        Update: {
          clicks?: number | null
          cluster_slug?: string
          conversions?: number | null
          ctr?: number | null
          id?: string
          impressions?: number | null
          position?: number | null
          recorded_at?: string
          url?: string
        }
        Relationships: []
      }
      content_templates: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_global: boolean
          kind: Database["public"]["Enums"]["template_kind"]
          name: string
          payload: NonNullable<Json>
          portal_id: string | null
          preview_url: string | null
          slug: string
          status: string
          tags: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_global?: boolean
          kind: Database["public"]["Enums"]["template_kind"]
          name: string
          payload?: NonNullable<Json>
          portal_id?: string | null
          preview_url?: string | null
          slug: string
          status?: string
          tags?: string[]
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_global?: boolean
          kind?: Database["public"]["Enums"]["template_kind"]
          name?: string
          payload?: NonNullable<Json>
          portal_id?: string | null
          preview_url?: string | null
          slug?: string
          status?: string
          tags?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_templates_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "content_templates_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_settings: {
        Row: {
          assignees: string[]
          distribution_mode: string
          fixed_assignee: string | null
          id: string
          round_robin_pointer: number
          singleton: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assignees?: string[]
          distribution_mode?: string
          fixed_assignee?: string | null
          id?: string
          round_robin_pointer?: number
          singleton?: boolean
          updated_at?: string
        }
        Update: {
          assignees?: string[]
          distribution_mode?: string
          fixed_assignee?: string | null
          id?: string
          round_robin_pointer?: number
          singleton?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      cross_sell_opportunities: {
        Row: {
          created_at: string
          ecosystem_id: string | null
          from_portal_id: string | null
          id: string
          identity_id: string | null
          metadata: NonNullable<Json>
          offer_slug: string | null
          offer_title: string | null
          reason: string | null
          score: number
          status: string
          to_portal_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ecosystem_id?: string | null
          from_portal_id?: string | null
          id?: string
          identity_id?: string | null
          metadata?: NonNullable<Json>
          offer_slug?: string | null
          offer_title?: string | null
          reason?: string | null
          score?: number
          status?: string
          to_portal_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          ecosystem_id?: string | null
          from_portal_id?: string | null
          id?: string
          identity_id?: string | null
          metadata?: NonNullable<Json>
          offer_slug?: string | null
          offer_title?: string | null
          reason?: string | null
          score?: number
          status?: string
          to_portal_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cross_sell_opportunities_ecosystem_id_fkey"
            columns: ["ecosystem_id"]
            isOneToOne: false
            referencedRelation: "ecosystems"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cross_sell_opportunities_from_portal_id_fkey"
            columns: ["from_portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "cross_sell_opportunities_from_portal_id_fkey"
            columns: ["from_portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cross_sell_opportunities_identity_id_fkey"
            columns: ["identity_id"]
            isOneToOne: false
            referencedRelation: "customer_identities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cross_sell_opportunities_to_portal_id_fkey"
            columns: ["to_portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "cross_sell_opportunities_to_portal_id_fkey"
            columns: ["to_portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_identities: {
        Row: {
          created_at: string
          document: string | null
          ecosystem_id: string | null
          first_seen_at: string
          full_name: string | null
          id: string
          last_seen_at: string
          metadata: NonNullable<Json>
          primary_email: string | null
          primary_phone: string | null
          tags: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document?: string | null
          ecosystem_id?: string | null
          first_seen_at?: string
          full_name?: string | null
          id?: string
          last_seen_at?: string
          metadata?: NonNullable<Json>
          primary_email?: string | null
          primary_phone?: string | null
          tags?: string[]
          updated_at?: string
        }
        Update: {
          created_at?: string
          document?: string | null
          ecosystem_id?: string | null
          first_seen_at?: string
          full_name?: string | null
          id?: string
          last_seen_at?: string
          metadata?: NonNullable<Json>
          primary_email?: string | null
          primary_phone?: string | null
          tags?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_identities_ecosystem_id_fkey"
            columns: ["ecosystem_id"]
            isOneToOne: false
            referencedRelation: "ecosystems"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_identity_links: {
        Row: {
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          identity_id: string
          link_source: string | null
          portal_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          identity_id: string
          link_source?: string | null
          portal_id?: string | null
        }
        Update: {
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          identity_id?: string
          link_source?: string | null
          portal_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_identity_links_identity_id_fkey"
            columns: ["identity_id"]
            isOneToOne: false
            referencedRelation: "customer_identities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_identity_links_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "customer_identity_links_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_touchpoints: {
        Row: {
          created_at: string
          description: string | null
          ecosystem_id: string | null
          id: string
          identity_id: string
          kind: string
          occurred_at: string
          payload: NonNullable<Json>
          portal_id: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          ecosystem_id?: string | null
          id?: string
          identity_id: string
          kind: string
          occurred_at?: string
          payload?: NonNullable<Json>
          portal_id?: string | null
          title?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          ecosystem_id?: string | null
          id?: string
          identity_id?: string
          kind?: string
          occurred_at?: string
          payload?: NonNullable<Json>
          portal_id?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_touchpoints_ecosystem_id_fkey"
            columns: ["ecosystem_id"]
            isOneToOne: false
            referencedRelation: "ecosystems"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_touchpoints_identity_id_fkey"
            columns: ["identity_id"]
            isOneToOne: false
            referencedRelation: "customer_identities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_touchpoints_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "customer_touchpoints_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      dw_events: {
        Row: {
          created_at: string
          ecosystem_id: string | null
          entity_id: string | null
          entity_type: string | null
          event_type: string
          id: string
          identity_id: string | null
          numeric_value: number | null
          occurred_at: string
          payload: NonNullable<Json>
          portal_id: string | null
          source: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ecosystem_id?: string | null
          entity_id?: string | null
          entity_type?: string | null
          event_type: string
          id?: string
          identity_id?: string | null
          numeric_value?: number | null
          occurred_at?: string
          payload?: NonNullable<Json>
          portal_id?: string | null
          source?: string | null
        }
        Update: {
          created_at?: string
          ecosystem_id?: string | null
          entity_id?: string | null
          entity_type?: string | null
          event_type?: string
          id?: string
          identity_id?: string | null
          numeric_value?: number | null
          occurred_at?: string
          payload?: NonNullable<Json>
          portal_id?: string | null
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dw_events_ecosystem_id_fkey"
            columns: ["ecosystem_id"]
            isOneToOne: false
            referencedRelation: "ecosystems"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dw_events_identity_id_fkey"
            columns: ["identity_id"]
            isOneToOne: false
            referencedRelation: "customer_identities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dw_events_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "dw_events_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      dynamic_form_conditions: {
        Row: {
          action: string
          created_at: string
          form_id: string
          from_question_id: string
          id: string
          operator: string
          priority: number
          target_question_id: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          form_id: string
          from_question_id: string
          id?: string
          operator: string
          priority?: number
          target_question_id?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          action?: string
          created_at?: string
          form_id?: string
          from_question_id?: string
          id?: string
          operator?: string
          priority?: number
          target_question_id?: string | null
          value?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "dynamic_form_conditions_form_id_fkey"
            columns: ["form_id"]
            isOneToOne: false
            referencedRelation: "dynamic_forms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dynamic_form_conditions_from_question_id_fkey"
            columns: ["from_question_id"]
            isOneToOne: false
            referencedRelation: "dynamic_form_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dynamic_form_conditions_target_question_id_fkey"
            columns: ["target_question_id"]
            isOneToOne: false
            referencedRelation: "dynamic_form_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      dynamic_form_leads: {
        Row: {
          answers_json: NonNullable<Json>
          assigned_to: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          form_id: string
          id: string
          intent_level: string
          metadata_json: NonNullable<Json>
          pipeline_stage: string
          score: number
          score_breakdown: NonNullable<Json>
          tags: string[]
          whatsapp_alert_error: string | null
          whatsapp_alert_sent_at: string | null
          whatsapp_alert_status: string | null
          whatsapp_user_url: string | null
        }
        ComputedFields: never
        Insert: {
          answers_json?: NonNullable<Json>
          assigned_to?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          form_id: string
          id?: string
          intent_level?: string
          metadata_json?: NonNullable<Json>
          pipeline_stage?: string
          score?: number
          score_breakdown?: NonNullable<Json>
          tags?: string[]
          whatsapp_alert_error?: string | null
          whatsapp_alert_sent_at?: string | null
          whatsapp_alert_status?: string | null
          whatsapp_user_url?: string | null
        }
        Update: {
          answers_json?: NonNullable<Json>
          assigned_to?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          form_id?: string
          id?: string
          intent_level?: string
          metadata_json?: NonNullable<Json>
          pipeline_stage?: string
          score?: number
          score_breakdown?: NonNullable<Json>
          tags?: string[]
          whatsapp_alert_error?: string | null
          whatsapp_alert_sent_at?: string | null
          whatsapp_alert_status?: string | null
          whatsapp_user_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dynamic_form_leads_form_id_fkey"
            columns: ["form_id"]
            isOneToOne: false
            referencedRelation: "dynamic_forms"
            referencedColumns: ["id"]
          },
        ]
      }
      dynamic_form_questions: {
        Row: {
          created_at: string
          form_id: string
          hint: string | null
          id: string
          key: string
          label: string
          options_json: NonNullable<Json>
          order_index: number
          placeholder: string | null
          required: boolean
          step_id: string | null
          type: string
          updated_at: string
          validation_json: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          form_id: string
          hint?: string | null
          id?: string
          key: string
          label: string
          options_json?: NonNullable<Json>
          order_index?: number
          placeholder?: string | null
          required?: boolean
          step_id?: string | null
          type: string
          updated_at?: string
          validation_json?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          form_id?: string
          hint?: string | null
          id?: string
          key?: string
          label?: string
          options_json?: NonNullable<Json>
          order_index?: number
          placeholder?: string | null
          required?: boolean
          step_id?: string | null
          type?: string
          updated_at?: string
          validation_json?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "dynamic_form_questions_form_id_fkey"
            columns: ["form_id"]
            isOneToOne: false
            referencedRelation: "dynamic_forms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dynamic_form_questions_step_id_fkey"
            columns: ["step_id"]
            isOneToOne: false
            referencedRelation: "dynamic_form_steps"
            referencedColumns: ["id"]
          },
        ]
      }
      dynamic_form_steps: {
        Row: {
          created_at: string
          cta_label: string | null
          form_id: string
          id: string
          order_index: number
          subtitle: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cta_label?: string | null
          form_id: string
          id?: string
          order_index?: number
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          cta_label?: string | null
          form_id?: string
          id?: string
          order_index?: number
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dynamic_form_steps_form_id_fkey"
            columns: ["form_id"]
            isOneToOne: false
            referencedRelation: "dynamic_forms"
            referencedColumns: ["id"]
          },
        ]
      }
      dynamic_form_versions: {
        Row: {
          form_id: string
          id: string
          notes: string | null
          published_at: string
          published_by: string | null
          snapshot: NonNullable<Json>
          version_number: number
        }
        ComputedFields: never
        Insert: {
          form_id: string
          id?: string
          notes?: string | null
          published_at?: string
          published_by?: string | null
          snapshot: NonNullable<Json>
          version_number: number
        }
        Update: {
          form_id?: string
          id?: string
          notes?: string | null
          published_at?: string
          published_by?: string | null
          snapshot?: NonNullable<Json>
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "dynamic_form_versions_form_id_fkey"
            columns: ["form_id"]
            isOneToOne: false
            referencedRelation: "dynamic_forms"
            referencedColumns: ["id"]
          },
        ]
      }
      dynamic_forms: {
        Row: {
          config_json: NonNullable<Json>
          created_at: string
          created_by: string | null
          current_version: number
          description: string | null
          id: string
          name: string
          published_version_id: string | null
          slug: string
          status: string
          updated_at: string
          whatsapp_config: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          config_json?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          current_version?: number
          description?: string | null
          id?: string
          name: string
          published_version_id?: string | null
          slug: string
          status?: string
          updated_at?: string
          whatsapp_config?: NonNullable<Json>
        }
        Update: {
          config_json?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          current_version?: number
          description?: string | null
          id?: string
          name?: string
          published_version_id?: string | null
          slug?: string
          status?: string
          updated_at?: string
          whatsapp_config?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "dynamic_forms_published_version_id_fkey"
            columns: ["published_version_id"]
            isOneToOne: false
            referencedRelation: "dynamic_form_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      ecosystem_portals: {
        Row: {
          created_at: string
          ecosystem_id: string
          id: string
          portal_id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ecosystem_id: string
          id?: string
          portal_id: string
          role?: string
        }
        Update: {
          created_at?: string
          ecosystem_id?: string
          id?: string
          portal_id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "ecosystem_portals_ecosystem_id_fkey"
            columns: ["ecosystem_id"]
            isOneToOne: false
            referencedRelation: "ecosystems"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ecosystem_portals_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "ecosystem_portals_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      ecosystems: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          settings: NonNullable<Json>
          slug: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          settings?: NonNullable<Json>
          slug: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          settings?: NonNullable<Json>
          slug?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      editorial_calendar: {
        Row: {
          cluster_slug: string
          commercial_value: number
          created_at: string
          funnel: string
          id: string
          intent: string
          notes: string | null
          priority: number
          published_url: string | null
          related_service_slug: string | null
          scheduled_for: string | null
          slug: string
          status: string
          template: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cluster_slug: string
          commercial_value?: number
          created_at?: string
          funnel: string
          id?: string
          intent: string
          notes?: string | null
          priority?: number
          published_url?: string | null
          related_service_slug?: string | null
          scheduled_for?: string | null
          slug: string
          status?: string
          template: string
          title: string
          updated_at?: string
        }
        Update: {
          cluster_slug?: string
          commercial_value?: number
          created_at?: string
          funnel?: string
          id?: string
          intent?: string
          notes?: string | null
          priority?: number
          published_url?: string | null
          related_service_slug?: string | null
          scheduled_for?: string | null
          slug?: string
          status?: string
          template?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      experiments: {
        Row: {
          clicks: number
          conversions: number
          experiment_name: string
          id: string
          impressions: number
          portal_id: string | null
          updated_at: string
          variant: string
        }
        ComputedFields: never
        Insert: {
          clicks?: number
          conversions?: number
          experiment_name: string
          id?: string
          impressions?: number
          portal_id?: string | null
          updated_at?: string
          variant: string
        }
        Update: {
          clicks?: number
          conversions?: number
          experiment_name?: string
          id?: string
          impressions?: number
          portal_id?: string | null
          updated_at?: string
          variant?: string
        }
        Relationships: [
          {
            foreignKeyName: "experiments_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "experiments_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      field_audit_log: {
        Row: {
          actor: string | null
          actor_is_admin: boolean | null
          created_at: string
          field_name: string
          id: string
          new_value: string | null
          old_value: string | null
          operation: string
          row_id: string
          table_name: string
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          actor_is_admin?: boolean | null
          created_at?: string
          field_name: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          operation: string
          row_id: string
          table_name: string
        }
        Update: {
          actor?: string | null
          actor_is_admin?: boolean | null
          created_at?: string
          field_name?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          operation?: string
          row_id?: string
          table_name?: string
        }
        Relationships: []
      }
      gps_consent_log: {
        Row: {
          created_at: string
          decision: string
          id: string
          page: string | null
          session_id: string | null
          user_agent: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decision: string
          id?: string
          page?: string | null
          session_id?: string | null
          user_agent?: string | null
          visitor_id?: string | null
        }
        Update: {
          created_at?: string
          decision?: string
          id?: string
          page?: string | null
          session_id?: string | null
          user_agent?: string | null
          visitor_id?: string | null
        }
        Relationships: []
      }
      gsc_page_metrics: {
        Row: {
          clicks: number
          created_at: string
          ctr: number
          date: string
          id: string
          impressions: number
          page: string
          page_type: string
          position: number
          query: string | null
        }
        ComputedFields: never
        Insert: {
          clicks?: number
          created_at?: string
          ctr?: number
          date: string
          id?: string
          impressions?: number
          page: string
          page_type?: string
          position?: number
          query?: string | null
        }
        Update: {
          clicks?: number
          created_at?: string
          ctr?: number
          date?: string
          id?: string
          impressions?: number
          page?: string
          page_type?: string
          position?: number
          query?: string | null
        }
        Relationships: []
      }
      gsc_sync_log: {
        Row: {
          created_at: string
          duration_ms: number | null
          error_message: string | null
          id: string
          kind: string
          rows_count: number
          site_url: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          id?: string
          kind: string
          rows_count?: number
          site_url?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          duration_ms?: number | null
          error_message?: string | null
          id?: string
          kind?: string
          rows_count?: number
          site_url?: string | null
          status?: string
        }
        Relationships: []
      }
      hero_slides: {
        Row: {
          badge: string | null
          bg_gradient: string | null
          created_at: string
          cta_href: string | null
          cta_label: string | null
          cta_secondary_href: string | null
          cta_secondary_label: string | null
          eyebrow: string | null
          id: string
          image_path: string | null
          image_url: string | null
          is_active: boolean
          page: string
          sort_order: number
          subtitle: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          badge?: string | null
          bg_gradient?: string | null
          created_at?: string
          cta_href?: string | null
          cta_label?: string | null
          cta_secondary_href?: string | null
          cta_secondary_label?: string | null
          eyebrow?: string | null
          id?: string
          image_path?: string | null
          image_url?: string | null
          is_active?: boolean
          page?: string
          sort_order?: number
          subtitle?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          badge?: string | null
          bg_gradient?: string | null
          created_at?: string
          cta_href?: string | null
          cta_label?: string | null
          cta_secondary_href?: string | null
          cta_secondary_label?: string | null
          eyebrow?: string | null
          id?: string
          image_path?: string | null
          image_url?: string | null
          is_active?: boolean
          page?: string
          sort_order?: number
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      identity_stitch_log: {
        Row: {
          actor: string | null
          created_at: string
          error_message: string | null
          id: string
          source: string | null
          status: string
          stitched_count: number
          user_id: string | null
          user_ref: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          source?: string | null
          status?: string
          stitched_count?: number
          user_id?: string | null
          user_ref?: string | null
          visitor_id?: string | null
        }
        Update: {
          actor?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          source?: string | null
          status?: string
          stitched_count?: number
          user_id?: string | null
          user_ref?: string | null
          visitor_id?: string | null
        }
        Relationships: []
      }
      index_coverage_actions: {
        Row: {
          action_key: string
          actor: string | null
          created_at: string
          id: string
          issue_id: string
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          action_key: string
          actor?: string | null
          created_at?: string
          id?: string
          issue_id: string
          notes?: string | null
        }
        Update: {
          action_key?: string
          actor?: string | null
          created_at?: string
          id?: string
          issue_id?: string
          notes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "index_coverage_actions_issue_id_fkey"
            columns: ["issue_id"]
            isOneToOne: false
            referencedRelation: "index_coverage_issues"
            referencedColumns: ["id"]
          },
        ]
      }
      index_coverage_issues: {
        Row: {
          created_at: string
          detected_at: string
          id: string
          issue_type: string
          message: string | null
          metadata: Json | null
          resolved_at: string | null
          source: string
          status_code: number | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detected_at?: string
          id?: string
          issue_type: string
          message?: string | null
          metadata?: Json | null
          resolved_at?: string | null
          source?: string
          status_code?: number | null
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          detected_at?: string
          id?: string
          issue_type?: string
          message?: string | null
          metadata?: Json | null
          resolved_at?: string | null
          source?: string
          status_code?: number | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      index_coverage_snapshots: {
        Row: {
          count: number
          created_at: string
          day: string
          id: string
          issue_type: string
          open_count: number
        }
        ComputedFields: never
        Insert: {
          count?: number
          created_at?: string
          day: string
          id?: string
          issue_type: string
          open_count?: number
        }
        Update: {
          count?: number
          created_at?: string
          day?: string
          id?: string
          issue_type?: string
          open_count?: number
        }
        Relationships: []
      }
      indexnow_submissions: {
        Row: {
          created_at: string
          engine: string
          error_message: string | null
          id: string
          response_code: number | null
          status: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          engine?: string
          error_message?: string | null
          id?: string
          response_code?: number | null
          status?: string
          url: string
        }
        Update: {
          created_at?: string
          engine?: string
          error_message?: string | null
          id?: string
          response_code?: number | null
          status?: string
          url?: string
        }
        Relationships: []
      }
      integration_health_checks: {
        Row: {
          checked_at: string
          id: string
          key: string
          latency_ms: number | null
          message: string | null
          source: string
          status: string
        }
        ComputedFields: never
        Insert: {
          checked_at?: string
          id?: string
          key: string
          latency_ms?: number | null
          message?: string | null
          source?: string
          status: string
        }
        Update: {
          checked_at?: string
          id?: string
          key?: string
          latency_ms?: number | null
          message?: string | null
          source?: string
          status?: string
        }
        Relationships: []
      }
      integration_schemas: {
        Row: {
          description: string | null
          enabled: boolean
          fields: NonNullable<Json>
          key: string
          label: string
          sort_order: number
          testable: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          enabled?: boolean
          fields?: NonNullable<Json>
          key: string
          label: string
          sort_order?: number
          testable?: boolean
          updated_at?: string
        }
        Update: {
          description?: string | null
          enabled?: boolean
          fields?: NonNullable<Json>
          key?: string
          label?: string
          sort_order?: number
          testable?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      integration_status: {
        Row: {
          key: string
          last_alert_at: string | null
          last_message: string | null
          last_status: string
          last_tested_at: string | null
          last_tested_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          key: string
          last_alert_at?: string | null
          last_message?: string | null
          last_status?: string
          last_tested_at?: string | null
          last_tested_by?: string | null
          updated_at?: string
        }
        Update: {
          key?: string
          last_alert_at?: string | null
          last_message?: string | null
          last_status?: string
          last_tested_at?: string | null
          last_tested_by?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      ip_blocklist: {
        Row: {
          asn: string | null
          block_reason: string
          country: string | null
          expires_at: string
          first_seen_at: string
          hits: number
          ip_hash: string
          risk_score: number
        }
        ComputedFields: never
        Insert: {
          asn?: string | null
          block_reason: string
          country?: string | null
          expires_at?: string
          first_seen_at?: string
          hits?: number
          ip_hash: string
          risk_score?: number
        }
        Update: {
          asn?: string | null
          block_reason?: string
          country?: string | null
          expires_at?: string
          first_seen_at?: string
          hits?: number
          ip_hash?: string
          risk_score?: number
        }
        Relationships: []
      }
      landing_overrides: {
        Row: {
          created_at: string
          draft_value: Json | null
          id: string
          key: string
          published_at: string | null
          published_value: Json | null
          scope: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          draft_value?: Json | null
          id?: string
          key: string
          published_at?: string | null
          published_value?: Json | null
          scope?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          draft_value?: Json | null
          id?: string
          key?: string
          published_at?: string | null
          published_value?: Json | null
          scope?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      landing_overrides_history: {
        Row: {
          action: string
          changed_fields: string[]
          created_at: string
          created_by: string | null
          id: string
          key: string
          override_id: string
          scope: string
          value: Json | null
        }
        ComputedFields: never
        Insert: {
          action: string
          changed_fields?: string[]
          created_at?: string
          created_by?: string | null
          id?: string
          key: string
          override_id: string
          scope: string
          value?: Json | null
        }
        Update: {
          action?: string
          changed_fields?: string[]
          created_at?: string
          created_by?: string | null
          id?: string
          key?: string
          override_id?: string
          scope?: string
          value?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "landing_overrides_history_override_id_fkey"
            columns: ["override_id"]
            isOneToOne: false
            referencedRelation: "landing_overrides"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_delivery_ledger: {
        Row: {
          attempted_at: string | null
          client_key: string | null
          created_at: string
          delivered_at: string | null
          delivery_status: string
          destination_status: string
          failure_reason: string | null
          has_recoverable_contact: boolean
          id: string
          lead_id: string
          lead_table: string
          recoverability_status: string
          slug: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string | null
          client_key?: string | null
          created_at?: string
          delivered_at?: string | null
          delivery_status?: string
          destination_status?: string
          failure_reason?: string | null
          has_recoverable_contact?: boolean
          id?: string
          lead_id: string
          lead_table?: string
          recoverability_status?: string
          slug?: string | null
          updated_at?: string
        }
        Update: {
          attempted_at?: string | null
          client_key?: string | null
          created_at?: string
          delivered_at?: string | null
          delivery_status?: string
          destination_status?: string
          failure_reason?: string | null
          has_recoverable_contact?: boolean
          id?: string
          lead_id?: string
          lead_table?: string
          recoverability_status?: string
          slug?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_delivery_ledger_lead_fk"
            columns: ["lead_id"]
            isOneToOne: true
            referencedRelation: "dynamic_form_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_history: {
        Row: {
          actor: string | null
          created_at: string
          from_value: string | null
          id: string
          kind: string
          lead_id: string
          note: string | null
          to_value: string | null
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          created_at?: string
          from_value?: string | null
          id?: string
          kind: string
          lead_id: string
          note?: string | null
          to_value?: string | null
        }
        Update: {
          actor?: string | null
          created_at?: string
          from_value?: string | null
          id?: string
          kind?: string
          lead_id?: string
          note?: string | null
          to_value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_history_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "lead_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_pipeline_rules: {
        Row: {
          action: NonNullable<Json>
          created_at: string
          created_by: string | null
          enabled: boolean
          form_id: string | null
          id: string
          name: string
          priority: number
          trigger: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          form_id?: string | null
          id?: string
          name: string
          priority?: number
          trigger?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          action?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          form_id?: string | null
          id?: string
          name?: string
          priority?: number
          trigger?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_pipeline_rules_form_id_fkey"
            columns: ["form_id"]
            isOneToOne: false
            referencedRelation: "dynamic_forms"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_routing_log: {
        Row: {
          created_at: string
          id: string
          lead_id: string | null
          payload: NonNullable<Json>
          reason: string | null
          rule_id: string | null
          score: number | null
          target_id: string | null
          target_kind: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lead_id?: string | null
          payload?: NonNullable<Json>
          reason?: string | null
          rule_id?: string | null
          score?: number | null
          target_id?: string | null
          target_kind?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          lead_id?: string | null
          payload?: NonNullable<Json>
          reason?: string | null
          rule_id?: string | null
          score?: number | null
          target_id?: string | null
          target_kind?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_routing_log_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "lead_routing_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_routing_rules: {
        Row: {
          created_at: string
          ecosystem_id: string | null
          enabled: boolean
          id: string
          match_category: string | null
          match_city: string | null
          match_source: string | null
          match_specialty: string | null
          match_state: string | null
          name: string
          notes: string | null
          portal_id: string | null
          priority: number
          strategy: string
          target_id: string | null
          target_kind: string
          target_pool: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ecosystem_id?: string | null
          enabled?: boolean
          id?: string
          match_category?: string | null
          match_city?: string | null
          match_source?: string | null
          match_specialty?: string | null
          match_state?: string | null
          name: string
          notes?: string | null
          portal_id?: string | null
          priority?: number
          strategy?: string
          target_id?: string | null
          target_kind: string
          target_pool?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          ecosystem_id?: string | null
          enabled?: boolean
          id?: string
          match_category?: string | null
          match_city?: string | null
          match_source?: string | null
          match_specialty?: string | null
          match_state?: string | null
          name?: string
          notes?: string | null
          portal_id?: string | null
          priority?: number
          strategy?: string
          target_id?: string | null
          target_kind?: string
          target_pool?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_routing_rules_ecosystem_id_fkey"
            columns: ["ecosystem_id"]
            isOneToOne: false
            referencedRelation: "ecosystems"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_routing_rules_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "lead_routing_rules_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_stage_history: {
        Row: {
          actor: string | null
          created_at: string
          from_stage: string | null
          id: string
          lead_id: string
          reason: string | null
          to_stage: string
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          created_at?: string
          from_stage?: string | null
          id?: string
          lead_id: string
          reason?: string | null
          to_stage: string
        }
        Update: {
          actor?: string | null
          created_at?: string
          from_stage?: string | null
          id?: string
          lead_id?: string
          reason?: string | null
          to_stage?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_stage_history_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "dynamic_form_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_submissions: {
        Row: {
          assignee: string | null
          audience_tag: string | null
          company: string | null
          created_at: string
          cta_variant: string | null
          email: string | null
          fbclid: string | null
          gclid: string | null
          hero_variant: string | null
          id: string
          landing_page: string | null
          last_interaction: string | null
          name: string | null
          notes: string | null
          offer_slug: string | null
          payload_json: Json | null
          phone: string | null
          portal_id: string | null
          referrer: string | null
          score: number
          score_label: string
          source: string | null
          status: string
          temperature: string | null
          updated_at: string
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          compute_lead_score: {
            label: string
            score: number
          } | null
        }
        ComputedFields: "compute_lead_score"
        Insert: {
          assignee?: string | null
          audience_tag?: string | null
          company?: string | null
          created_at?: string
          cta_variant?: string | null
          email?: string | null
          fbclid?: string | null
          gclid?: string | null
          hero_variant?: string | null
          id?: string
          landing_page?: string | null
          last_interaction?: string | null
          name?: string | null
          notes?: string | null
          offer_slug?: string | null
          payload_json?: Json | null
          phone?: string | null
          portal_id?: string | null
          referrer?: string | null
          score?: number
          score_label?: string
          source?: string | null
          status?: string
          temperature?: string | null
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          assignee?: string | null
          audience_tag?: string | null
          company?: string | null
          created_at?: string
          cta_variant?: string | null
          email?: string | null
          fbclid?: string | null
          gclid?: string | null
          hero_variant?: string | null
          id?: string
          landing_page?: string | null
          last_interaction?: string | null
          name?: string | null
          notes?: string | null
          offer_slug?: string | null
          payload_json?: Json | null
          phone?: string | null
          portal_id?: string | null
          referrer?: string | null
          score?: number
          score_label?: string
          source?: string | null
          status?: string
          temperature?: string | null
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_submissions_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "lead_submissions_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      lgpd_requests: {
        Row: {
          created_at: string
          document_hint: string | null
          email: string | null
          full_name: string
          id: string
          message: string | null
          protocol: string
          request_type: string
          status: string
          updated_at: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_hint?: string | null
          email?: string | null
          full_name: string
          id?: string
          message?: string | null
          protocol: string
          request_type: string
          status?: string
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          created_at?: string
          document_hint?: string | null
          email?: string | null
          full_name?: string
          id?: string
          message?: string | null
          protocol?: string
          request_type?: string
          status?: string
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      lhci_runs: {
        Row: {
          accessibility: number | null
          best_practices: number | null
          branch: string | null
          cls: number | null
          commit_sha: string | null
          created_at: string
          decided_at: string | null
          decided_by: string | null
          decision: string | null
          decision_reason: string | null
          environment: string
          fcp_ms: number | null
          id: string
          ingestion_key: string | null
          lcp_ms: number | null
          logs: Json | null
          measured_at: string | null
          performance: number | null
          raw: Json | null
          seo: number | null
          status: string
          tbt_ms: number | null
          url: string
        }
        ComputedFields: never
        Insert: {
          accessibility?: number | null
          best_practices?: number | null
          branch?: string | null
          cls?: number | null
          commit_sha?: string | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision?: string | null
          decision_reason?: string | null
          environment?: string
          fcp_ms?: number | null
          id?: string
          ingestion_key?: string | null
          lcp_ms?: number | null
          logs?: Json | null
          measured_at?: string | null
          performance?: number | null
          raw?: Json | null
          seo?: number | null
          status?: string
          tbt_ms?: number | null
          url: string
        }
        Update: {
          accessibility?: number | null
          best_practices?: number | null
          branch?: string | null
          cls?: number | null
          commit_sha?: string | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision?: string | null
          decision_reason?: string | null
          environment?: string
          fcp_ms?: number | null
          id?: string
          ingestion_key?: string | null
          lcp_ms?: number | null
          logs?: Json | null
          measured_at?: string | null
          performance?: number | null
          raw?: Json | null
          seo?: number | null
          status?: string
          tbt_ms?: number | null
          url?: string
        }
        Relationships: []
      }
      license_audit_log: {
        Row: {
          action: string
          actor: string | null
          created_at: string
          id: string
          ip_hash: string | null
          license_id: string | null
          payload: NonNullable<Json>
          portal_id: string | null
          target: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor?: string | null
          created_at?: string
          id?: string
          ip_hash?: string | null
          license_id?: string | null
          payload?: NonNullable<Json>
          portal_id?: string | null
          target?: string | null
        }
        Update: {
          action?: string
          actor?: string | null
          created_at?: string
          id?: string
          ip_hash?: string | null
          license_id?: string | null
          payload?: NonNullable<Json>
          portal_id?: string | null
          target?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "license_audit_log_license_id_fkey"
            columns: ["license_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "license_audit_log_license_id_fkey"
            columns: ["license_id"]
            isOneToOne: false
            referencedRelation: "licenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "license_audit_log_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "license_audit_log_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      license_usage_metrics: {
        Row: {
          created_at: string
          custom: NonNullable<Json>
          day: string
          id: string
          leads_count: number
          license_id: string
          portal_id: string
          projects_count: number
          storage_mb: number
          users_count: number
          visits_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          custom?: NonNullable<Json>
          day?: string
          id?: string
          leads_count?: number
          license_id: string
          portal_id: string
          projects_count?: number
          storage_mb?: number
          users_count?: number
          visits_count?: number
        }
        Update: {
          created_at?: string
          custom?: NonNullable<Json>
          day?: string
          id?: string
          leads_count?: number
          license_id?: string
          portal_id?: string
          projects_count?: number
          storage_mb?: number
          users_count?: number
          visits_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "license_usage_metrics_license_id_fkey"
            columns: ["license_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "license_usage_metrics_license_id_fkey"
            columns: ["license_id"]
            isOneToOne: false
            referencedRelation: "licenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "license_usage_metrics_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "license_usage_metrics_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      licenses: {
        Row: {
          code: string
          created_at: string
          created_by: string | null
          expires_at: string | null
          features: NonNullable<Json>
          id: string
          limits: NonNullable<Json>
          metadata: NonNullable<Json>
          notes: string | null
          parent_license_id: string | null
          plan: string
          portal_id: string
          renews_at: string | null
          starts_at: string
          status: Database["public"]["Enums"]["license_status"]
          type: Database["public"]["Enums"]["license_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          features?: NonNullable<Json>
          id?: string
          limits?: NonNullable<Json>
          metadata?: NonNullable<Json>
          notes?: string | null
          parent_license_id?: string | null
          plan?: string
          portal_id: string
          renews_at?: string | null
          starts_at?: string
          status?: Database["public"]["Enums"]["license_status"]
          type?: Database["public"]["Enums"]["license_type"]
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          features?: NonNullable<Json>
          id?: string
          limits?: NonNullable<Json>
          metadata?: NonNullable<Json>
          notes?: string | null
          parent_license_id?: string | null
          plan?: string
          portal_id?: string
          renews_at?: string | null
          starts_at?: string
          status?: Database["public"]["Enums"]["license_status"]
          type?: Database["public"]["Enums"]["license_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "licenses_parent_license_id_fkey"
            columns: ["parent_license_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licenses_parent_license_id_fkey"
            columns: ["parent_license_id"]
            isOneToOne: false
            referencedRelation: "licenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licenses_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "licenses_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      local_pages: {
        Row: {
          body: string | null
          city: string
          created_at: string
          created_by: string | null
          ddd: string
          id: string
          intro: string | null
          meta_description: string | null
          meta_title: string | null
          published: boolean
          region: string
          slug: string
          state: string
          uf: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          city: string
          created_at?: string
          created_by?: string | null
          ddd?: string
          id?: string
          intro?: string | null
          meta_description?: string | null
          meta_title?: string | null
          published?: boolean
          region?: string
          slug: string
          state?: string
          uf: string
          updated_at?: string
        }
        Update: {
          body?: string | null
          city?: string
          created_at?: string
          created_by?: string | null
          ddd?: string
          id?: string
          intro?: string | null
          meta_description?: string | null
          meta_title?: string | null
          published?: boolean
          region?: string
          slug?: string
          state?: string
          uf?: string
          updated_at?: string
        }
        Relationships: []
      }
      marketplace_settings: {
        Row: {
          auto_distribute_limit: number
          distribution_mode: string
          rr_pointer: number
          singleton: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_distribute_limit?: number
          distribution_mode?: string
          rr_pointer?: number
          singleton?: boolean
          updated_at?: string
        }
        Update: {
          auto_distribute_limit?: number
          distribution_mode?: string
          rr_pointer?: number
          singleton?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      mk_categories: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          icon: string | null
          id: string
          name: string
          parent_id: string | null
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          parent_id?: string | null
          slug: string
          sort_order?: number
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          parent_id?: string | null
          slug?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "mk_categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "mk_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      mk_specialties: {
        Row: {
          category_id: string | null
          created_at: string
          id: string
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          id?: string
          name: string
          slug: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          id?: string
          name?: string
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "mk_specialties_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "mk_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      moderation_actions: {
        Row: {
          action: string
          actor_user_id: string | null
          created_at: string
          id: string
          reason: string | null
          target_id: string
          target_type: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          created_at?: string
          id?: string
          reason?: string | null
          target_id: string
          target_type: string
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          created_at?: string
          id?: string
          reason?: string | null
          target_id?: string
          target_type?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          kind: string
          link: string | null
          read_at: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          kind: string
          link?: string | null
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          kind?: string
          link?: string | null
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      offers: {
        Row: {
          active: boolean
          created_at: string
          cta: string
          description: string | null
          id: string
          landing_page: string | null
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          cta?: string
          description?: string | null
          id?: string
          landing_page?: string | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          cta?: string
          description?: string | null
          id?: string
          landing_page?: string | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      ops_job_control: {
        Row: {
          circuit_open_until: string | null
          consecutive_failures: number
          job: string
          paused: boolean
          running_since: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          circuit_open_until?: string | null
          consecutive_failures?: number
          job: string
          paused?: boolean
          running_since?: string | null
          updated_at?: string
        }
        Update: {
          circuit_open_until?: string | null
          consecutive_failures?: number
          job?: string
          paused?: boolean
          running_since?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      ops_job_runs: {
        Row: {
          created_at: string
          duration_ms: number | null
          error: string | null
          finished_at: string | null
          id: string
          job: string
          metadata: NonNullable<Json>
          started_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_ms?: number | null
          error?: string | null
          finished_at?: string | null
          id?: string
          job: string
          metadata?: NonNullable<Json>
          started_at?: string
          status?: string
        }
        Update: {
          created_at?: string
          duration_ms?: number | null
          error?: string | null
          finished_at?: string | null
          id?: string
          job?: string
          metadata?: NonNullable<Json>
          started_at?: string
          status?: string
        }
        Relationships: []
      }
      order_support_requests: {
        Row: {
          created_at: string
          expires_at: string
          funnel_session_id: string | null
          id: string
          ip_hash: string | null
          order_id: string
          status: string
          token_hash: string
          updated_at: string
          use_count: number
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          funnel_session_id?: string | null
          id?: string
          ip_hash?: string | null
          order_id: string
          status?: string
          token_hash: string
          updated_at?: string
          use_count?: number
          used_at?: string | null
        }
        Update: {
          created_at?: string
          expires_at?: string
          funnel_session_id?: string | null
          id?: string
          ip_hash?: string | null
          order_id?: string
          status?: string
          token_hash?: string
          updated_at?: string
          use_count?: number
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_support_requests_funnel_session_id_fkey"
            columns: ["funnel_session_id"]
            isOneToOne: false
            referencedRelation: "visitor_funnel_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_support_requests_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          created_at: string
          currency: string
          customer_email: string | null
          customer_name: string | null
          customer_phone: string | null
          id: string
          items: NonNullable<Json>
          metadata: NonNullable<Json>
          notes: string | null
          paid_at: string | null
          payment_method: string | null
          status: string
          total: number
          updated_at: string
          user_id: string
          whatsapp_handoff_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          id?: string
          items?: NonNullable<Json>
          metadata?: NonNullable<Json>
          notes?: string | null
          paid_at?: string | null
          payment_method?: string | null
          status?: string
          total?: number
          updated_at?: string
          user_id: string
          whatsapp_handoff_at?: string | null
        }
        Update: {
          created_at?: string
          currency?: string
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          id?: string
          items?: NonNullable<Json>
          metadata?: NonNullable<Json>
          notes?: string | null
          paid_at?: string | null
          payment_method?: string | null
          status?: string
          total?: number
          updated_at?: string
          user_id?: string
          whatsapp_handoff_at?: string | null
        }
        Relationships: []
      }
      partner_attributions: {
        Row: {
          campaign: string | null
          conversion_type: string
          created_at: string
          id: string
          landing_path: string | null
          lead_id: string | null
          link_id: string | null
          notes: string | null
          partner_id: string
          status: string
          value_cents: number
        }
        ComputedFields: never
        Insert: {
          campaign?: string | null
          conversion_type?: string
          created_at?: string
          id?: string
          landing_path?: string | null
          lead_id?: string | null
          link_id?: string | null
          notes?: string | null
          partner_id: string
          status?: string
          value_cents?: number
        }
        Update: {
          campaign?: string | null
          conversion_type?: string
          created_at?: string
          id?: string
          landing_path?: string | null
          lead_id?: string | null
          link_id?: string | null
          notes?: string | null
          partner_id?: string
          status?: string
          value_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: "partner_attributions_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "partner_links"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_attributions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_ranking_30d"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "partner_attributions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_audit_log: {
        Row: {
          action: string
          actor: string | null
          created_at: string
          id: string
          partner_id: string | null
          payload: Json | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor?: string | null
          created_at?: string
          id?: string
          partner_id?: string | null
          payload?: Json | null
        }
        Update: {
          action?: string
          actor?: string | null
          created_at?: string
          id?: string
          partner_id?: string | null
          payload?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_audit_log_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_ranking_30d"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "partner_audit_log_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_clicks: {
        Row: {
          city: string | null
          country: string | null
          created_at: string
          id: string
          ip_hash: string | null
          link_id: string
          partner_id: string
          referer: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          country?: string | null
          created_at?: string
          id?: string
          ip_hash?: string | null
          link_id: string
          partner_id: string
          referer?: string | null
          user_agent?: string | null
        }
        Update: {
          city?: string | null
          country?: string | null
          created_at?: string
          id?: string
          ip_hash?: string | null
          link_id?: string
          partner_id?: string
          referer?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_clicks_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "partner_links"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_clicks_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_ranking_30d"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "partner_clicks_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_commissions: {
        Row: {
          attribution_id: string | null
          base_amount_cents: number
          commission_amount_cents: number
          commission_type: string
          created_at: string
          id: string
          notes: string | null
          partner_id: string
          period: string | null
          rule_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attribution_id?: string | null
          base_amount_cents?: number
          commission_amount_cents?: number
          commission_type: string
          created_at?: string
          id?: string
          notes?: string | null
          partner_id: string
          period?: string | null
          rule_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          attribution_id?: string | null
          base_amount_cents?: number
          commission_amount_cents?: number
          commission_type?: string
          created_at?: string
          id?: string
          notes?: string | null
          partner_id?: string
          period?: string | null
          rule_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_commissions_attribution_id_fkey"
            columns: ["attribution_id"]
            isOneToOne: true
            referencedRelation: "partner_attributions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_commissions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_ranking_30d"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "partner_commissions_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_commissions_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "commission_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_links: {
        Row: {
          active: boolean
          campaign: string | null
          code: string
          created_at: string
          id: string
          label: string | null
          partner_id: string
          target_path: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          campaign?: string | null
          code: string
          created_at?: string
          id?: string
          label?: string | null
          partner_id: string
          target_path?: string
        }
        Update: {
          active?: boolean
          campaign?: string | null
          code?: string
          created_at?: string
          id?: string
          label?: string | null
          partner_id?: string
          target_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_links_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_ranking_30d"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "partner_links_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_materials: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          id: string
          kind: Database["public"]["Enums"]["material_kind"]
          title: string
          url: string
          visible_to_kinds: Database["public"]["Enums"]["partner_kind"][]
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          kind: Database["public"]["Enums"]["material_kind"]
          title: string
          url: string
          visible_to_kinds?: Database["public"]["Enums"]["partner_kind"][]
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["material_kind"]
          title?: string
          url?: string
          visible_to_kinds?: Database["public"]["Enums"]["partner_kind"][]
        }
        Relationships: []
      }
      partner_territories: {
        Row: {
          created_at: string
          ends_at: string | null
          exclusivity: Database["public"]["Enums"]["territory_exclusivity"]
          id: string
          partner_id: string
          scope: Database["public"]["Enums"]["territory_scope"]
          starts_at: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_at?: string | null
          exclusivity?: Database["public"]["Enums"]["territory_exclusivity"]
          id?: string
          partner_id: string
          scope: Database["public"]["Enums"]["territory_scope"]
          starts_at?: string | null
          value: string
        }
        Update: {
          created_at?: string
          ends_at?: string | null
          exclusivity?: Database["public"]["Enums"]["territory_exclusivity"]
          id?: string
          partner_id?: string
          scope?: Database["public"]["Enums"]["territory_scope"]
          starts_at?: string | null
          value?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_territories_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_ranking_30d"
            referencedColumns: ["partner_id"]
          },
          {
            foreignKeyName: "partner_territories_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partners: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          areas: string[]
          bio: string | null
          city: string | null
          company: string | null
          created_at: string
          email: string
          email_lower: string | null
          id: string
          kind: Database["public"]["Enums"]["partner_kind"]
          name: string
          notes: string | null
          phone: string | null
          specialties: string[]
          state: string | null
          status: Database["public"]["Enums"]["partner_status"]
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          areas?: string[]
          bio?: string | null
          city?: string | null
          company?: string | null
          created_at?: string
          email: string
          email_lower?: never
          id?: string
          kind?: Database["public"]["Enums"]["partner_kind"]
          name: string
          notes?: string | null
          phone?: string | null
          specialties?: string[]
          state?: string | null
          status?: Database["public"]["Enums"]["partner_status"]
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          areas?: string[]
          bio?: string | null
          city?: string | null
          company?: string | null
          created_at?: string
          email?: string
          email_lower?: never
          id?: string
          kind?: Database["public"]["Enums"]["partner_kind"]
          name?: string
          notes?: string | null
          phone?: string | null
          specialties?: string[]
          state?: string | null
          status?: Database["public"]["Enums"]["partner_status"]
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      plans: {
        Row: {
          active: boolean
          created_at: string
          cta_href: string
          cta_label: string
          description: string | null
          features: NonNullable<Json>
          highlight: boolean
          id: string
          name: string
          period: Database["public"]["Enums"]["plan_period"]
          price_cents: number | null
          price_label: string | null
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          cta_href?: string
          cta_label?: string
          description?: string | null
          features?: NonNullable<Json>
          highlight?: boolean
          id?: string
          name: string
          period?: Database["public"]["Enums"]["plan_period"]
          price_cents?: number | null
          price_label?: string | null
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          cta_href?: string
          cta_label?: string
          description?: string | null
          features?: NonNullable<Json>
          highlight?: boolean
          id?: string
          name?: string
          period?: Database["public"]["Enums"]["plan_period"]
          price_cents?: number | null
          price_label?: string | null
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      popup_config_audit: {
        Row: {
          action: string
          actor: string | null
          created_at: string
          id: string
          new_values: Json | null
          old_values: Json | null
          slug: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor?: string | null
          created_at?: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          slug: string
        }
        Update: {
          action?: string
          actor?: string | null
          created_at?: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          slug?: string
        }
        Relationships: []
      }
      popup_configs: {
        Row: {
          alert_thresholds: NonNullable<Json>
          bullets: string[] | null
          created_at: string
          cta_label: string | null
          description: string | null
          dismiss_label: string | null
          enabled: boolean
          funnel_slug: string | null
          highlight: string | null
          id: string
          kicker: string | null
          notify_channels: NonNullable<Json>
          rules: NonNullable<Json>
          sample_rate: number
          simulation_enabled: boolean
          slug: string
          title: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          alert_thresholds?: NonNullable<Json>
          bullets?: string[] | null
          created_at?: string
          cta_label?: string | null
          description?: string | null
          dismiss_label?: string | null
          enabled?: boolean
          funnel_slug?: string | null
          highlight?: string | null
          id?: string
          kicker?: string | null
          notify_channels?: NonNullable<Json>
          rules?: NonNullable<Json>
          sample_rate?: number
          simulation_enabled?: boolean
          slug: string
          title?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          alert_thresholds?: NonNullable<Json>
          bullets?: string[] | null
          created_at?: string
          cta_label?: string | null
          description?: string | null
          dismiss_label?: string | null
          enabled?: boolean
          funnel_slug?: string | null
          highlight?: string | null
          id?: string
          kicker?: string | null
          notify_channels?: NonNullable<Json>
          rules?: NonNullable<Json>
          sample_rate?: number
          simulation_enabled?: boolean
          slug?: string
          title?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      portal_companies: {
        Row: {
          company_id: string
          created_at: string
          featured: boolean
          portal_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          featured?: boolean
          portal_id: string
        }
        Update: {
          company_id?: string
          created_at?: string
          featured?: boolean
          portal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_companies_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_companies_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_companies_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "portal_companies_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_members: {
        Row: {
          created_at: string
          id: string
          permissions: NonNullable<Json>
          portal_id: string
          role: Database["public"]["Enums"]["portal_role"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          permissions?: NonNullable<Json>
          portal_id: string
          role?: Database["public"]["Enums"]["portal_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          permissions?: NonNullable<Json>
          portal_id?: string
          role?: Database["public"]["Enums"]["portal_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_members_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "portal_members_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_providers: {
        Row: {
          created_at: string
          featured: boolean
          portal_id: string
          provider_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          featured?: boolean
          portal_id: string
          provider_id: string
        }
        Update: {
          created_at?: string
          featured?: boolean
          portal_id?: string
          provider_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_providers_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "portal_providers_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_providers_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_providers_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers_public"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_services: {
        Row: {
          custom_name: string | null
          custom_payload: NonNullable<Json>
          custom_price: number | null
          enabled: boolean
          portal_id: string
          service_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          custom_name?: string | null
          custom_payload?: NonNullable<Json>
          custom_price?: number | null
          enabled?: boolean
          portal_id: string
          service_id: string
          updated_at?: string
        }
        Update: {
          custom_name?: string | null
          custom_payload?: NonNullable<Json>
          custom_price?: number | null
          enabled?: boolean
          portal_id?: string
          service_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_services_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "portal_services_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portal_services_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "service_catalog"
            referencedColumns: ["id"]
          },
        ]
      }
      portals: {
        Row: {
          accent_color: string | null
          aliases: string[]
          brand: NonNullable<Json>
          contact: NonNullable<Json>
          created_at: string
          domain: string | null
          id: string
          is_default: boolean
          logo_url: string | null
          name: string
          primary_color: string | null
          seo: NonNullable<Json>
          settings: NonNullable<Json>
          slug: string
          social: NonNullable<Json>
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          aliases?: string[]
          brand?: NonNullable<Json>
          contact?: NonNullable<Json>
          created_at?: string
          domain?: string | null
          id?: string
          is_default?: boolean
          logo_url?: string | null
          name: string
          primary_color?: string | null
          seo?: NonNullable<Json>
          settings?: NonNullable<Json>
          slug: string
          social?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Update: {
          accent_color?: string | null
          aliases?: string[]
          brand?: NonNullable<Json>
          contact?: NonNullable<Json>
          created_at?: string
          domain?: string | null
          id?: string
          is_default?: boolean
          logo_url?: string | null
          name?: string
          primary_color?: string | null
          seo?: NonNullable<Json>
          settings?: NonNullable<Json>
          slug?: string
          social?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      portfolio_client_settings: {
        Row: {
          archived_at: string | null
          brand_colors: NonNullable<Json>
          canonical_url: string
          catalog_cover_url: string
          city: string
          client_key: string
          content_blocks: NonNullable<Json>
          content_version: number
          cover_focal: NonNullable<Json>
          created_at: string
          cta_label: string
          display_name: string
          funnel_enabled: boolean
          funnel_recipient: string
          gallery: NonNullable<Json>
          gallery_items: NonNullable<Json>
          hero_focal: NonNullable<Json>
          hero_headline: string
          hero_image_url: string
          hero_subheadline: string
          id: string
          lifecycle_status: string
          logo_url: string
          motion_settings: Json | null
          preset: string
          project_kind: string
          published: boolean
          ready_at: string | null
          segment: string
          seo_description: string
          seo_keywords: string
          seo_schema: Json | null
          seo_title: string
          services: NonNullable<Json>
          share_copy: string
          slug: string
          social_image_url: string
          social_version: string
          source_snapshot: NonNullable<Json>
          state: string
          summary: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          brand_colors?: NonNullable<Json>
          canonical_url?: string
          catalog_cover_url?: string
          city?: string
          client_key: string
          content_blocks?: NonNullable<Json>
          content_version?: number
          cover_focal?: NonNullable<Json>
          created_at?: string
          cta_label?: string
          display_name?: string
          funnel_enabled?: boolean
          funnel_recipient?: string
          gallery?: NonNullable<Json>
          gallery_items?: NonNullable<Json>
          hero_focal?: NonNullable<Json>
          hero_headline?: string
          hero_image_url?: string
          hero_subheadline?: string
          id?: string
          lifecycle_status?: string
          logo_url?: string
          motion_settings?: Json | null
          preset?: string
          project_kind?: string
          published?: boolean
          ready_at?: string | null
          segment?: string
          seo_description?: string
          seo_keywords?: string
          seo_schema?: Json | null
          seo_title?: string
          services?: NonNullable<Json>
          share_copy?: string
          slug: string
          social_image_url?: string
          social_version?: string
          source_snapshot?: NonNullable<Json>
          state?: string
          summary?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          archived_at?: string | null
          brand_colors?: NonNullable<Json>
          canonical_url?: string
          catalog_cover_url?: string
          city?: string
          client_key?: string
          content_blocks?: NonNullable<Json>
          content_version?: number
          cover_focal?: NonNullable<Json>
          created_at?: string
          cta_label?: string
          display_name?: string
          funnel_enabled?: boolean
          funnel_recipient?: string
          gallery?: NonNullable<Json>
          gallery_items?: NonNullable<Json>
          hero_focal?: NonNullable<Json>
          hero_headline?: string
          hero_image_url?: string
          hero_subheadline?: string
          id?: string
          lifecycle_status?: string
          logo_url?: string
          motion_settings?: Json | null
          preset?: string
          project_kind?: string
          published?: boolean
          ready_at?: string | null
          segment?: string
          seo_description?: string
          seo_keywords?: string
          seo_schema?: Json | null
          seo_title?: string
          services?: NonNullable<Json>
          share_copy?: string
          slug?: string
          social_image_url?: string
          social_version?: string
          source_snapshot?: NonNullable<Json>
          state?: string
          summary?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      portfolio_client_settings_history: {
        Row: {
          actor: string | null
          client_key: string
          created_at: string
          field: string
          id: string
          new_value: string | null
          old_value: string | null
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          client_key: string
          created_at?: string
          field: string
          id?: string
          new_value?: string | null
          old_value?: string | null
        }
        Update: {
          actor?: string | null
          client_key?: string
          created_at?: string
          field?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
        }
        Relationships: []
      }
      portfolio_destination_proposals: {
        Row: {
          candidate_address: string | null
          candidate_category: string | null
          candidate_name: string | null
          client_key: string
          created_at: string
          id: string
          maps_url: string | null
          match_strength: string
          phone_digits: string
          place_id: string | null
          query: string | null
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          slug: string
          source: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          candidate_address?: string | null
          candidate_category?: string | null
          candidate_name?: string | null
          client_key: string
          created_at?: string
          id?: string
          maps_url?: string | null
          match_strength?: string
          phone_digits: string
          place_id?: string | null
          query?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          slug: string
          source?: string
          status?: string
          updated_at?: string
        }
        Update: {
          candidate_address?: string | null
          candidate_category?: string | null
          candidate_name?: string | null
          client_key?: string
          created_at?: string
          id?: string
          maps_url?: string | null
          match_strength?: string
          phone_digits?: string
          place_id?: string | null
          query?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          slug?: string
          source?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      portfolio_destination_requests: {
        Row: {
          channel: string
          client_key: string
          created_at: string
          created_by: string | null
          id: string
          response_at: string | null
          response_note: string | null
          sent_at: string
          sent_note: string | null
          slug: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          client_key: string
          created_at?: string
          created_by?: string | null
          id?: string
          response_at?: string | null
          response_note?: string | null
          sent_at?: string
          sent_note?: string | null
          slug?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          channel?: string
          client_key?: string
          created_at?: string
          created_by?: string | null
          id?: string
          response_at?: string | null
          response_note?: string | null
          sent_at?: string
          sent_note?: string | null
          slug?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      portfolio_destination_revisions: {
        Row: {
          client_key: string
          confirmed_at: string
          confirmed_by: string | null
          destination_fingerprint: string | null
          destination_masked: string | null
          evidence: string | null
          id: string
          new_status: string
          previous_status: string | null
          provenance_source: string
          shared_with_ack: boolean
          slug: string | null
          validated_at: string | null
          validation_result: string | null
        }
        ComputedFields: never
        Insert: {
          client_key: string
          confirmed_at?: string
          confirmed_by?: string | null
          destination_fingerprint?: string | null
          destination_masked?: string | null
          evidence?: string | null
          id?: string
          new_status: string
          previous_status?: string | null
          provenance_source: string
          shared_with_ack?: boolean
          slug?: string | null
          validated_at?: string | null
          validation_result?: string | null
        }
        Update: {
          client_key?: string
          confirmed_at?: string
          confirmed_by?: string | null
          destination_fingerprint?: string | null
          destination_masked?: string | null
          evidence?: string | null
          id?: string
          new_status?: string
          previous_status?: string | null
          provenance_source?: string
          shared_with_ack?: boolean
          slug?: string | null
          validated_at?: string | null
          validation_result?: string | null
        }
        Relationships: []
      }
      portfolio_funnel_recipient_backup: {
        Row: {
          client_key: string
          created_at: string
          funnel_enabled: boolean
          funnel_recipient: string
          id: string
          label: string
          published: boolean
          slug: string
          taken_at: string
        }
        ComputedFields: never
        Insert: {
          client_key: string
          created_at?: string
          funnel_enabled?: boolean
          funnel_recipient?: string
          id?: string
          label?: string
          published?: boolean
          slug?: string
          taken_at?: string
        }
        Update: {
          client_key?: string
          created_at?: string
          funnel_enabled?: boolean
          funnel_recipient?: string
          id?: string
          label?: string
          published?: boolean
          slug?: string
          taken_at?: string
        }
        Relationships: []
      }
      portfolio_place_seo: {
        Row: {
          created_at: string
          created_by: string | null
          intro: string | null
          local_business: Json | null
          meta_description: string | null
          meta_title: string | null
          published: boolean
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          intro?: string | null
          local_business?: Json | null
          meta_description?: string | null
          meta_title?: string | null
          published?: boolean
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          intro?: string | null
          local_business?: Json | null
          meta_description?: string | null
          meta_title?: string | null
          published?: boolean
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      portfolio_web_vitals: {
        Row: {
          captured_at: string
          id: string
          metric: string
          metric_id: string
          path: string
          slug: string
          value: number
        }
        ComputedFields: never
        Insert: {
          captured_at?: string
          id?: string
          metric: string
          metric_id: string
          path: string
          slug: string
          value: number
        }
        Update: {
          captured_at?: string
          id?: string
          metric?: string
          metric_id?: string
          path?: string
          slug?: string
          value?: number
        }
        Relationships: []
      }
      portfolio_whatsapp_confirmations: {
        Row: {
          client_key: string
          confirmed_at: string
          confirmed_by: string | null
          evidence: string
          revoked_at: string | null
          updated_at: string
          whatsapp_digits: string
        }
        ComputedFields: never
        Insert: {
          client_key: string
          confirmed_at?: string
          confirmed_by?: string | null
          evidence: string
          revoked_at?: string | null
          updated_at?: string
          whatsapp_digits: string
        }
        Update: {
          client_key?: string
          confirmed_at?: string
          confirmed_by?: string | null
          evidence?: string
          revoked_at?: string | null
          updated_at?: string
          whatsapp_digits?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          company: string | null
          created_at: string
          display_name: string | null
          email: string | null
          full_name: string | null
          id: string
          phone: string | null
          slug: string | null
          twofa_enabled: boolean
          twofa_enabled_at: string | null
          updated_at: string
          user_ref: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          company?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          slug?: string | null
          twofa_enabled?: boolean
          twofa_enabled_at?: string | null
          updated_at?: string
          user_ref?: string | null
        }
        Update: {
          avatar_url?: string | null
          company?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          slug?: string | null
          twofa_enabled?: boolean
          twofa_enabled_at?: string | null
          updated_at?: string
          user_ref?: string | null
        }
        Relationships: []
      }
      project_documents: {
        Row: {
          created_at: string
          created_by: string | null
          file_path: string | null
          id: string
          kind: string
          mime_type: string | null
          project_id: string
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          file_path?: string | null
          id?: string
          kind?: string
          mime_type?: string | null
          project_id: string
          title: string
          url?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          file_path?: string | null
          id?: string
          kind?: string
          mime_type?: string | null
          project_id?: string
          title?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_documents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          client_id: string
          created_at: string
          deliverables: string | null
          description: string | null
          due_date: string | null
          id: string
          name: string
          notes: string | null
          owner: string | null
          start_date: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          deliverables?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          name: string
          notes?: string | null
          owner?: string | null
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          deliverables?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          name?: string
          notes?: string | null
          owner?: string | null
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      provider_categories: {
        Row: {
          category_id: string
          provider_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          provider_id: string
        }
        Update: {
          category_id?: string
          provider_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_categories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "mk_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_categories_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_categories_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers_public"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_portfolio: {
        Row: {
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          link: string | null
          provider_id: string
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          link?: string | null
          provider_id: string
          sort_order?: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          link?: string | null
          provider_id?: string
          sort_order?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "provider_portfolio_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "provider_portfolio_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "providers_public"
            referencedColumns: ["id"]
          },
        ]
      }
      providers: {
        Row: {
          avatar_url: string | null
          bio: string | null
          city: string | null
          cover_url: string | null
          created_at: string
          display_name: string
          email: string | null
          headline: string | null
          id: string
          phone: string | null
          rating_avg: number
          rating_count: number
          service_regions: string[]
          slug: string
          social: NonNullable<Json>
          specialties: string[]
          state: string | null
          status: string
          updated_at: string
          user_id: string | null
          verified: boolean
          views_count: number
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          city?: string | null
          cover_url?: string | null
          created_at?: string
          display_name: string
          email?: string | null
          headline?: string | null
          id?: string
          phone?: string | null
          rating_avg?: number
          rating_count?: number
          service_regions?: string[]
          slug: string
          social?: NonNullable<Json>
          specialties?: string[]
          state?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
          verified?: boolean
          views_count?: number
          whatsapp?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          city?: string | null
          cover_url?: string | null
          created_at?: string
          display_name?: string
          email?: string | null
          headline?: string | null
          id?: string
          phone?: string | null
          rating_avg?: number
          rating_count?: number
          service_regions?: string[]
          slug?: string
          social?: NonNullable<Json>
          specialties?: string[]
          state?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
          verified?: boolean
          views_count?: number
          whatsapp?: string | null
        }
        Relationships: []
      }
      quiz_pixel_events: {
        Row: {
          answer_label: string | null
          created_at: string
          event_type: string
          id: string
          lead_id: string | null
          page_path: string | null
          quiz_key: string
          session_key: string
          step_index: number
          step_key: string
        }
        ComputedFields: never
        Insert: {
          answer_label?: string | null
          created_at?: string
          event_type: string
          id?: string
          lead_id?: string | null
          page_path?: string | null
          quiz_key: string
          session_key: string
          step_index?: number
          step_key?: string
        }
        Update: {
          answer_label?: string | null
          created_at?: string
          event_type?: string
          id?: string
          lead_id?: string | null
          page_path?: string | null
          quiz_key?: string
          session_key?: string
          step_index?: number
          step_key?: string
        }
        Relationships: []
      }
      rate_limit_buckets: {
        Row: {
          created_at: string
          id: number
          ip_hash: string
          scope: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          ip_hash: string
          scope: string
        }
        Update: {
          created_at?: string
          id?: number
          ip_hash?: string
          scope?: string
        }
        Relationships: []
      }
      redirects: {
        Row: {
          created_at: string
          enabled: boolean
          from_path: string
          hits: number
          id: string
          last_hit_at: string | null
          notes: string | null
          status_code: number
          to_path: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          from_path: string
          hits?: number
          id?: string
          last_hit_at?: string | null
          notes?: string | null
          status_code?: number
          to_path: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          from_path?: string
          hits?: number
          id?: string
          last_hit_at?: string | null
          notes?: string | null
          status_code?: number
          to_path?: string
          updated_at?: string
        }
        Relationships: []
      }
      remarketing_audiences: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          id: string
          name: string
          rule: NonNullable<Json>
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name: string
          rule?: NonNullable<Json>
          slug: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          rule?: NonNullable<Json>
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      request_distributions: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          request_id: string
          status: string
          target_id: string
          target_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          request_id: string
          status?: string
          target_id: string
          target_type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          request_id?: string
          status?: string
          target_id?: string
          target_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "request_distributions_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "service_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          author_email: string | null
          author_name: string | null
          author_user_id: string | null
          comment: string | null
          created_at: string
          id: string
          rating: number
          status: string
          target_id: string
          target_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_email?: string | null
          author_name?: string | null
          author_user_id?: string | null
          comment?: string | null
          created_at?: string
          id?: string
          rating: number
          status?: string
          target_id: string
          target_type: string
          updated_at?: string
        }
        Update: {
          author_email?: string | null
          author_name?: string | null
          author_user_id?: string | null
          comment?: string | null
          created_at?: string
          id?: string
          rating?: number
          status?: string
          target_id?: string
          target_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      route_404_log: {
        Row: {
          first_seen: string
          hits: number
          id: string
          last_seen: string
          path: string
          referrer: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          first_seen?: string
          hits?: number
          id?: string
          last_seen?: string
          path: string
          referrer?: string | null
          user_agent?: string | null
        }
        Update: {
          first_seen?: string
          hits?: number
          id?: string
          last_seen?: string
          path?: string
          referrer?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      seo_alerts: {
        Row: {
          alert_type: string
          created_at: string
          fix_link: string | null
          id: string
          notified_at: string | null
          probable_cause: string | null
          resolved_at: string | null
          severity: string
          suggested_fix: string | null
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          created_at?: string
          fix_link?: string | null
          id?: string
          notified_at?: string | null
          probable_cause?: string | null
          resolved_at?: string | null
          severity?: string
          suggested_fix?: string | null
          title: string
          url?: string | null
        }
        Update: {
          alert_type?: string
          created_at?: string
          fix_link?: string | null
          id?: string
          notified_at?: string | null
          probable_cause?: string | null
          resolved_at?: string | null
          severity?: string
          suggested_fix?: string | null
          title?: string
          url?: string | null
        }
        Relationships: []
      }
      seo_audit_history: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          delta_pct: number | null
          details: NonNullable<Json>
          id: string
          kind: Database["public"]["Enums"]["seo_audit_kind"]
          notes: string | null
          ran_at: string
          status: Database["public"]["Enums"]["seo_audit_status"]
          summary: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          delta_pct?: number | null
          details?: NonNullable<Json>
          id?: string
          kind: Database["public"]["Enums"]["seo_audit_kind"]
          notes?: string | null
          ran_at?: string
          status?: Database["public"]["Enums"]["seo_audit_status"]
          summary?: NonNullable<Json>
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          delta_pct?: number | null
          details?: NonNullable<Json>
          id?: string
          kind?: Database["public"]["Enums"]["seo_audit_kind"]
          notes?: string | null
          ran_at?: string
          status?: Database["public"]["Enums"]["seo_audit_status"]
          summary?: NonNullable<Json>
        }
        Relationships: []
      }
      seo_monitor_runs: {
        Row: {
          alerted: boolean
          details: NonNullable<Json>
          id: string
          jsonld_ok: boolean
          jsonld_routes_checked: number | null
          jsonld_routes_failed: number | null
          robots_ok: boolean
          run_at: string
          sitemap_ok: boolean
          sitemap_url_count: number | null
        }
        ComputedFields: never
        Insert: {
          alerted?: boolean
          details?: NonNullable<Json>
          id?: string
          jsonld_ok?: boolean
          jsonld_routes_checked?: number | null
          jsonld_routes_failed?: number | null
          robots_ok?: boolean
          run_at?: string
          sitemap_ok?: boolean
          sitemap_url_count?: number | null
        }
        Update: {
          alerted?: boolean
          details?: NonNullable<Json>
          id?: string
          jsonld_ok?: boolean
          jsonld_routes_checked?: number | null
          jsonld_routes_failed?: number | null
          robots_ok?: boolean
          run_at?: string
          sitemap_ok?: boolean
          sitemap_url_count?: number | null
        }
        Relationships: []
      }
      service_catalog: {
        Row: {
          active: boolean
          category: string | null
          code: string
          created_at: string
          default_price: number | null
          description: string | null
          id: string
          metadata: NonNullable<Json>
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category?: string | null
          code: string
          created_at?: string
          default_price?: number | null
          description?: string | null
          id?: string
          metadata?: NonNullable<Json>
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          category?: string | null
          code?: string
          created_at?: string
          default_price?: number | null
          description?: string | null
          id?: string
          metadata?: NonNullable<Json>
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      service_requests: {
        Row: {
          budget_range: string | null
          category_slug: string | null
          city: string | null
          created_at: string
          description: string | null
          id: string
          metadata: NonNullable<Json>
          portal_id: string | null
          requester_email: string | null
          requester_name: string
          requester_phone: string | null
          requester_user_id: string | null
          state: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          budget_range?: string | null
          category_slug?: string | null
          city?: string | null
          created_at?: string
          description?: string | null
          id?: string
          metadata?: NonNullable<Json>
          portal_id?: string | null
          requester_email?: string | null
          requester_name: string
          requester_phone?: string | null
          requester_user_id?: string | null
          state?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          budget_range?: string | null
          category_slug?: string | null
          city?: string | null
          created_at?: string
          description?: string | null
          id?: string
          metadata?: NonNullable<Json>
          portal_id?: string | null
          requester_email?: string | null
          requester_name?: string
          requester_phone?: string | null
          requester_user_id?: string | null
          state?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_requests_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "service_requests_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          benefits: NonNullable<Json>
          category: string
          conditions: string | null
          created_at: string
          cta_label: string
          cta_target: string | null
          delivery_days: string | null
          description: string
          display_order: number
          faq: NonNullable<Json>
          funnels: NonNullable<Json>
          gallery: NonNullable<Json>
          h1: string
          id: string
          image_alt: string | null
          image_path: string | null
          is_active: boolean
          is_featured: boolean
          is_solution: boolean | null
          keywords: NonNullable<Json>
          name: string
          og_image_path: string | null
          og_type: string
          price: number | null
          price_from: number | null
          price_period: string | null
          problems: NonNullable<Json>
          process: NonNullable<Json>
          rich_html: string | null
          schema_jsonld: NonNullable<Json>
          sections: NonNullable<Json>
          seo_description: string | null
          seo_title: string | null
          service_type: string
          show_in_footer: boolean
          show_in_home_featured: boolean
          show_in_menu: boolean
          show_in_sitemap: boolean
          slug: string
          tagline: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          benefits?: NonNullable<Json>
          category: string
          conditions?: string | null
          created_at?: string
          cta_label?: string
          cta_target?: string | null
          delivery_days?: string | null
          description: string
          display_order?: number
          faq?: NonNullable<Json>
          funnels?: NonNullable<Json>
          gallery?: NonNullable<Json>
          h1: string
          id?: string
          image_alt?: string | null
          image_path?: string | null
          is_active?: boolean
          is_featured?: boolean
          is_solution?: boolean | null
          keywords?: NonNullable<Json>
          name: string
          og_image_path?: string | null
          og_type?: string
          price?: number | null
          price_from?: number | null
          price_period?: string | null
          problems?: NonNullable<Json>
          process?: NonNullable<Json>
          rich_html?: string | null
          schema_jsonld?: NonNullable<Json>
          sections?: NonNullable<Json>
          seo_description?: string | null
          seo_title?: string | null
          service_type: string
          show_in_footer?: boolean
          show_in_home_featured?: boolean
          show_in_menu?: boolean
          show_in_sitemap?: boolean
          slug: string
          tagline?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          benefits?: NonNullable<Json>
          category?: string
          conditions?: string | null
          created_at?: string
          cta_label?: string
          cta_target?: string | null
          delivery_days?: string | null
          description?: string
          display_order?: number
          faq?: NonNullable<Json>
          funnels?: NonNullable<Json>
          gallery?: NonNullable<Json>
          h1?: string
          id?: string
          image_alt?: string | null
          image_path?: string | null
          is_active?: boolean
          is_featured?: boolean
          is_solution?: boolean | null
          keywords?: NonNullable<Json>
          name?: string
          og_image_path?: string | null
          og_type?: string
          price?: number | null
          price_from?: number | null
          price_period?: string | null
          problems?: NonNullable<Json>
          process?: NonNullable<Json>
          rich_html?: string | null
          schema_jsonld?: NonNullable<Json>
          sections?: NonNullable<Json>
          seo_description?: string | null
          seo_title?: string | null
          service_type?: string
          show_in_footer?: boolean
          show_in_home_featured?: boolean
          show_in_menu?: boolean
          show_in_sitemap?: boolean
          slug?: string
          tagline?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      settings_change_log: {
        Row: {
          action: string
          at: string
          id: string
          key: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          at?: string
          id?: string
          key?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          at?: string
          id?: string
          key?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      site_sections: {
        Row: {
          created_at: string
          enabled: boolean
          id: string
          key: string
          label: string
          page: string
          sort_order: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          id?: string
          key: string
          label: string
          page: string
          sort_order?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          enabled?: boolean
          id?: string
          key?: string
          label?: string
          page?: string
          sort_order?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      support_agents: {
        Row: {
          created_at: string
          created_by: string
          display_name: string
          is_active: boolean
          preferences: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          display_name: string
          is_active?: boolean
          preferences?: NonNullable<Json>
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          display_name?: string
          is_active?: boolean
          preferences?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_agents_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          body: string
          client_id: string
          created_at: string
          id: string
          priority: string
          project_id: string | null
          status: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          client_id: string
          created_at?: string
          id?: string
          priority?: string
          project_id?: string | null
          status?: string
          subject: string
          updated_at?: string
        }
        Update: {
          body?: string
          client_id?: string
          created_at?: string
          id?: string
          priority?: string
          project_id?: string | null
          status?: string
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_messages: {
        Row: {
          author_id: string
          author_role: string
          body: string
          created_at: string
          id: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          author_role?: string
          body: string
          created_at?: string
          id?: string
          ticket_id: string
        }
        Update: {
          author_id?: string
          author_role?: string
          body?: string
          created_at?: string
          id?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      url_index_watch: {
        Row: {
          coverage_state: string | null
          first_seen_at: string
          id: string
          indexed: boolean
          indexed_at: string | null
          last_checked_at: string | null
          last_error: string | null
          notes: string | null
          section: string
          sitemap: string | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          coverage_state?: string | null
          first_seen_at?: string
          id?: string
          indexed?: boolean
          indexed_at?: string | null
          last_checked_at?: string | null
          last_error?: string | null
          notes?: string | null
          section?: string
          sitemap?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          coverage_state?: string | null
          first_seen_at?: string
          id?: string
          indexed?: boolean
          indexed_at?: string | null
          last_checked_at?: string | null
          last_error?: string | null
          notes?: string | null
          section?: string
          sitemap?: string | null
          updated_at?: string
          url?: string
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
        ComputedFields: never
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
      visitantes_rastreio: {
        Row: {
          asn: string | null
          block_reason: string | null
          blocked: boolean
          city: string | null
          country: string | null
          created_at: string
          day: string
          fbclid: string | null
          gclid: string | null
          id: string
          ip_address: unknown
          ip_hash: string
          is_bot: boolean
          landing_page: string | null
          meta: NonNullable<Json>
          method: string | null
          path: string | null
          portal_id: string | null
          query: string | null
          referer: string | null
          region: string | null
          risk_score: number
          session_id: string | null
          tenant_slug: string | null
          ua_browser: string | null
          ua_device: string | null
          ua_os: string | null
          user_agent: string | null
          user_id: string | null
          user_ref: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          asn?: string | null
          block_reason?: string | null
          blocked?: boolean
          city?: string | null
          country?: string | null
          created_at?: string
          day?: string
          fbclid?: string | null
          gclid?: string | null
          id?: string
          ip_address?: unknown
          ip_hash: string
          is_bot?: boolean
          landing_page?: string | null
          meta?: NonNullable<Json>
          method?: string | null
          path?: string | null
          portal_id?: string | null
          query?: string | null
          referer?: string | null
          region?: string | null
          risk_score?: number
          session_id?: string | null
          tenant_slug?: string | null
          ua_browser?: string | null
          ua_device?: string | null
          ua_os?: string | null
          user_agent?: string | null
          user_id?: string | null
          user_ref?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          visitor_id?: string | null
        }
        Update: {
          asn?: string | null
          block_reason?: string | null
          blocked?: boolean
          city?: string | null
          country?: string | null
          created_at?: string
          day?: string
          fbclid?: string | null
          gclid?: string | null
          id?: string
          ip_address?: unknown
          ip_hash?: string
          is_bot?: boolean
          landing_page?: string | null
          meta?: NonNullable<Json>
          method?: string | null
          path?: string | null
          portal_id?: string | null
          query?: string | null
          referer?: string | null
          region?: string | null
          risk_score?: number
          session_id?: string | null
          tenant_slug?: string | null
          ua_browser?: string | null
          ua_device?: string | null
          ua_os?: string | null
          user_agent?: string | null
          user_id?: string | null
          user_ref?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          visitor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "visitantes_rastreio_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "visitantes_rastreio_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      visitantes_rastreio_daily_agg: {
        Row: {
          blocked_count: number
          bot_count: number
          created_at: string
          day: string
          top_country: string | null
          top_utm_source: string | null
          total_visits: number
          unique_visitors: number
        }
        ComputedFields: never
        Insert: {
          blocked_count?: number
          bot_count?: number
          created_at?: string
          day: string
          top_country?: string | null
          top_utm_source?: string | null
          total_visits?: number
          unique_visitors?: number
        }
        Update: {
          blocked_count?: number
          bot_count?: number
          created_at?: string
          day?: string
          top_country?: string | null
          top_utm_source?: string | null
          total_visits?: number
          unique_visitors?: number
        }
        Relationships: []
      }
      visitor_events: {
        Row: {
          asn: string | null
          block_reason: string | null
          blocked: boolean
          city: string | null
          country: string | null
          created_at: string
          day: string
          fbclid: string | null
          gclid: string | null
          id: number
          ip_address: string | null
          ip_hash: string | null
          is_bot: boolean
          landing_page: string | null
          method: string | null
          path: string | null
          portal_id: string | null
          query: string | null
          referer: string | null
          risk_score: number
          session_id: string | null
          status_code: number | null
          tenant_slug: string | null
          ua_browser: string | null
          ua_device: string | null
          ua_os: string | null
          user_agent: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          asn?: string | null
          block_reason?: string | null
          blocked?: boolean
          city?: string | null
          country?: string | null
          created_at?: string
          day?: string
          fbclid?: string | null
          gclid?: string | null
          id?: number
          ip_address?: string | null
          ip_hash?: string | null
          is_bot?: boolean
          landing_page?: string | null
          method?: string | null
          path?: string | null
          portal_id?: string | null
          query?: string | null
          referer?: string | null
          risk_score?: number
          session_id?: string | null
          status_code?: number | null
          tenant_slug?: string | null
          ua_browser?: string | null
          ua_device?: string | null
          ua_os?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          visitor_id?: string | null
        }
        Update: {
          asn?: string | null
          block_reason?: string | null
          blocked?: boolean
          city?: string | null
          country?: string | null
          created_at?: string
          day?: string
          fbclid?: string | null
          gclid?: string | null
          id?: number
          ip_address?: string | null
          ip_hash?: string | null
          is_bot?: boolean
          landing_page?: string | null
          method?: string | null
          path?: string | null
          portal_id?: string | null
          query?: string | null
          referer?: string | null
          risk_score?: number
          session_id?: string | null
          status_code?: number | null
          tenant_slug?: string | null
          ua_browser?: string | null
          ua_device?: string | null
          ua_os?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          visitor_id?: string | null
        }
        Relationships: []
      }
      visitor_funnel_sessions: {
        Row: {
          abandoned_at: string | null
          cart_snapshot_final: Json | null
          cart_snapshot_open: Json | null
          city_slug: string | null
          consent_state: NonNullable<Json>
          created_at: string
          expires_at: string
          fbclid: string | null
          funnel_slug: string | null
          gclid: string | null
          id: string
          last_step: number
          lead_id: string | null
          network_context: NonNullable<Json>
          opened_at: string
          origin_snapshot: NonNullable<Json>
          page_path: string | null
          page_url: string | null
          partial_answers: NonNullable<Json>
          product_id: string | null
          product_slug: string | null
          protocol: string | null
          redirected_at: string | null
          referrer: string | null
          service_slug: string | null
          session_id: string
          started_at: string | null
          status: Database["public"]["Enums"]["visitor_funnel_status"]
          submitted_at: string | null
          technical_context: NonNullable<Json>
          updated_at: string
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          abandoned_at?: string | null
          cart_snapshot_final?: Json | null
          cart_snapshot_open?: Json | null
          city_slug?: string | null
          consent_state?: NonNullable<Json>
          created_at?: string
          expires_at?: string
          fbclid?: string | null
          funnel_slug?: string | null
          gclid?: string | null
          id?: string
          last_step?: number
          lead_id?: string | null
          network_context?: NonNullable<Json>
          opened_at?: string
          origin_snapshot?: NonNullable<Json>
          page_path?: string | null
          page_url?: string | null
          partial_answers?: NonNullable<Json>
          product_id?: string | null
          product_slug?: string | null
          protocol?: string | null
          redirected_at?: string | null
          referrer?: string | null
          service_slug?: string | null
          session_id: string
          started_at?: string | null
          status?: Database["public"]["Enums"]["visitor_funnel_status"]
          submitted_at?: string | null
          technical_context?: NonNullable<Json>
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          visitor_id: string
        }
        Update: {
          abandoned_at?: string | null
          cart_snapshot_final?: Json | null
          cart_snapshot_open?: Json | null
          city_slug?: string | null
          consent_state?: NonNullable<Json>
          created_at?: string
          expires_at?: string
          fbclid?: string | null
          funnel_slug?: string | null
          gclid?: string | null
          id?: string
          last_step?: number
          lead_id?: string | null
          network_context?: NonNullable<Json>
          opened_at?: string
          origin_snapshot?: NonNullable<Json>
          page_path?: string | null
          page_url?: string | null
          partial_answers?: NonNullable<Json>
          product_id?: string | null
          product_slug?: string | null
          protocol?: string | null
          redirected_at?: string | null
          referrer?: string | null
          service_slug?: string | null
          session_id?: string
          started_at?: string | null
          status?: Database["public"]["Enums"]["visitor_funnel_status"]
          submitted_at?: string | null
          technical_context?: NonNullable<Json>
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          visitor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "visitor_funnel_sessions_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "lead_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      visitor_saved_filters: {
        Row: {
          created_at: string
          filters: NonNullable<Json>
          id: string
          is_shared: boolean
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filters?: NonNullable<Json>
          id?: string
          is_shared?: boolean
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          filters?: NonNullable<Json>
          id?: string
          is_shared?: boolean
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wa_dispatch_batches: {
        Row: {
          channel: string
          created_at: string
          created_by: string | null
          failed_count: number
          id: string
          notes: string | null
          sent_count: number
          skipped_count: number
          status: string
          template_name: string | null
          total_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          created_at?: string
          created_by?: string | null
          failed_count?: number
          id?: string
          notes?: string | null
          sent_count?: number
          skipped_count?: number
          status?: string
          template_name?: string | null
          total_count?: number
          updated_at?: string
        }
        Update: {
          channel?: string
          created_at?: string
          created_by?: string | null
          failed_count?: number
          id?: string
          notes?: string | null
          sent_count?: number
          skipped_count?: number
          status?: string
          template_name?: string | null
          total_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      wa_dispatch_messages: {
        Row: {
          batch_id: string
          created_at: string
          error_message: string | null
          id: string
          lead_id: string | null
          lead_source: string | null
          message_preview: string | null
          phone_e164: string
          provider_message_id: string | null
          sent_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          created_at?: string
          error_message?: string | null
          id?: string
          lead_id?: string | null
          lead_source?: string | null
          message_preview?: string | null
          phone_e164: string
          provider_message_id?: string | null
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          batch_id?: string
          created_at?: string
          error_message?: string | null
          id?: string
          lead_id?: string | null
          lead_source?: string | null
          message_preview?: string | null
          phone_e164?: string
          provider_message_id?: string | null
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wa_dispatch_messages_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "wa_dispatch_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      wa_funnel_sessions: {
        Row: {
          answers_json: Json | null
          completed: boolean
          completed_at: string | null
          created_at: string
          cta_variant: string | null
          current_step: number
          hero_variant: string | null
          id: string
          landing_page: string | null
          portal_id: string | null
          session_id: string | null
          started_at: string | null
          total_steps: number
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        ComputedFields: never
        Insert: {
          answers_json?: Json | null
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          cta_variant?: string | null
          current_step?: number
          hero_variant?: string | null
          id?: string
          landing_page?: string | null
          portal_id?: string | null
          session_id?: string | null
          started_at?: string | null
          total_steps?: number
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          answers_json?: Json | null
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          cta_variant?: string | null
          current_step?: number
          hero_variant?: string | null
          id?: string
          landing_page?: string | null
          portal_id?: string | null
          session_id?: string | null
          started_at?: string | null
          total_steps?: number
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wa_funnel_sessions_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "license_overview"
            referencedColumns: ["portal_id"]
          },
          {
            foreignKeyName: "wa_funnel_sessions_portal_id_fkey"
            columns: ["portal_id"]
            isOneToOne: false
            referencedRelation: "portals"
            referencedColumns: ["id"]
          },
        ]
      }
      wa_funnel_update_audit: {
        Row: {
          actor: string | null
          changed_fields: string[]
          created_at: string
          id: string
          new_values: Json | null
          old_values: Json | null
          session_id: string
          session_row_id: string
          success: boolean
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          changed_fields: string[]
          created_at?: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          session_id: string
          session_row_id: string
          success: boolean
        }
        Update: {
          actor?: string | null
          changed_fields?: string[]
          created_at?: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          session_id?: string
          session_row_id?: string
          success?: boolean
        }
        Relationships: []
      }
      wa_optouts: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          phone_e164: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          phone_e164: string
          reason?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          phone_e164?: string
          reason?: string | null
        }
        Relationships: []
      }
      whatsapp_redirect_tokens: {
        Row: {
          created_at: string
          destination_digits: string | null
          expires_at: string
          funnel_session_id: string | null
          id: string
          ip_hash: string | null
          last_used_at: string | null
          lead_id: string | null
          message: string | null
          token: string
          use_count: number
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          destination_digits?: string | null
          expires_at?: string
          funnel_session_id?: string | null
          id?: string
          ip_hash?: string | null
          last_used_at?: string | null
          lead_id?: string | null
          message?: string | null
          token: string
          use_count?: number
          used_at?: string | null
        }
        Update: {
          created_at?: string
          destination_digits?: string | null
          expires_at?: string
          funnel_session_id?: string | null
          id?: string
          ip_hash?: string | null
          last_used_at?: string | null
          lead_id?: string | null
          message?: string | null
          token?: string
          use_count?: number
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_redirect_tokens_funnel_session_fkey"
            columns: ["funnel_session_id"]
            isOneToOne: false
            referencedRelation: "visitor_funnel_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_redirect_tokens_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "dynamic_form_leads"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      companies_public: {
        Row: {
          categories: string[] | null
          city: string | null
          created_at: string | null
          description: string | null
          id: string | null
          logo_url: string | null
          rating_avg: number | null
          rating_count: number | null
          slug: string | null
          state: string | null
          status: string | null
          trade_name: string | null
          verified: boolean | null
        }
        ComputedFields: never
        Insert: {
          categories?: string[] | null
          city?: string | null
          created_at?: string | null
          description?: string | null
          id?: string | null
          logo_url?: string | null
          rating_avg?: number | null
          rating_count?: number | null
          slug?: string | null
          state?: string | null
          status?: string | null
          trade_name?: string | null
          verified?: boolean | null
        }
        Update: {
          categories?: string[] | null
          city?: string | null
          created_at?: string | null
          description?: string | null
          id?: string | null
          logo_url?: string | null
          rating_avg?: number | null
          rating_count?: number | null
          slug?: string | null
          state?: string | null
          status?: string | null
          trade_name?: string | null
          verified?: boolean | null
        }
        Relationships: []
      }
      landing_overrides_public: {
        Row: {
          key: string | null
          published_at: string | null
          published_value: Json | null
          scope: string | null
        }
        ComputedFields: never
        Insert: {
          key?: string | null
          published_at?: string | null
          published_value?: Json | null
          scope?: string | null
        }
        Update: {
          key?: string | null
          published_at?: string | null
          published_value?: Json | null
          scope?: string | null
        }
        Relationships: []
      }
      license_overview: {
        Row: {
          code: string | null
          domain: string | null
          expires_at: string | null
          id: string | null
          leads_count: number | null
          limits: Json | null
          plan: string | null
          portal_id: string | null
          portal_name: string | null
          portal_slug: string | null
          renews_at: string | null
          starts_at: string | null
          status: Database["public"]["Enums"]["license_status"] | null
          type: Database["public"]["Enums"]["license_type"] | null
          users_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      mv_block_reasons_daily: {
        Row: {
          day: string | null
          hits: number | null
          reason: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      mv_visitors_daily: {
        Row: {
          blocked: number | null
          bots: number | null
          countries: number | null
          day: string | null
          humans: number | null
          total: number | null
          unique_visitors: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      mv_visitors_hourly: {
        Row: {
          blocked: number | null
          bots: number | null
          hour: string | null
          humans: number | null
          total: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      partner_ranking_30d: {
        Row: {
          clicks_30d: number | null
          conversions_30d: number | null
          kind: Database["public"]["Enums"]["partner_kind"] | null
          leads_30d: number | null
          name: string | null
          partner_id: string | null
          revenue_cents_30d: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      providers_public: {
        Row: {
          avatar_url: string | null
          city: string | null
          created_at: string | null
          display_name: string | null
          headline: string | null
          id: string | null
          rating_avg: number | null
          rating_count: number | null
          slug: string | null
          specialties: string[] | null
          state: string | null
          status: string | null
          verified: boolean | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          city?: string | null
          created_at?: string | null
          display_name?: string | null
          headline?: string | null
          id?: string | null
          rating_avg?: number | null
          rating_count?: number | null
          slug?: string | null
          specialties?: string[] | null
          state?: string | null
          status?: string | null
          verified?: boolean | null
        }
        Update: {
          avatar_url?: string | null
          city?: string | null
          created_at?: string | null
          display_name?: string | null
          headline?: string | null
          id?: string | null
          rating_avg?: number | null
          rating_count?: number | null
          slug?: string | null
          specialties?: string[] | null
          state?: string | null
          status?: string | null
          verified?: boolean | null
        }
        Relationships: []
      }
      reviews_public: {
        Row: {
          author_name: string | null
          comment: string | null
          created_at: string | null
          id: string | null
          rating: number | null
          status: string | null
          target_id: string | null
          target_type: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          comment?: string | null
          created_at?: string | null
          id?: string | null
          rating?: number | null
          status?: string | null
          target_id?: string | null
          target_type?: string | null
          updated_at?: string | null
        }
        Update: {
          author_name?: string | null
          comment?: string | null
          created_at?: string | null
          id?: string | null
          rating?: number | null
          status?: string | null
          target_id?: string | null
          target_type?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      vw_unified_leads: {
        Row: {
          created_at: string | null
          dados_extras: Json | null
          etapa_atual: string | null
          id_lead: string | null
          nome: string | null
          origem: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      anonymize_visitantes_rastreio_old: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      bump_experiment: {
        Args: {
          p_clicks?: number
          p_conversions?: number
          p_impressions?: number
          p_name: string
          p_variant: string
        }
        Returns: undefined
      }
      can_manage_settings: { Args: { _uid: string }; Returns: boolean }
      can_view_partner_material: {
        Args: {
          _user_id: string
          _visible_to: Database["public"]["Enums"]["partner_kind"][]
        }
        Returns: boolean
      }
      check_and_record_rate_limit: {
        Args: {
          p_ip_hash: string
          p_max_hits: number
          p_scope: string
          p_window_seconds: number
        }
        Returns: boolean
      }
      check_license_limit: {
        Args: { p_portal_id: string; p_resource: string }
        Returns: undefined
      }
      compute_lead_score: {
        Args: {
          p_row: Omit<
            Database["public"]["Tables"]["lead_submissions"]["Row"],
            Database["public"]["Tables"]["lead_submissions"]["ComputedFields"]
          >
        }
        Returns: {
          label: string
          score: number
        }[]
      }
      consume_whatsapp_redirect_token: {
        Args: { p_reuse_window_ms?: number; p_token: string }
        Returns: {
          destination_digits: string
          funnel_session_id: string
          lead_id: string
          message: string
          status: string
          use_count: number
        }[]
      }
      crm_add_history_atomic: {
        Args: {
          p_actor: string
          p_kind: string
          p_lead_id: string
          p_note: string
          p_portal_id: string
        }
        Returns: string
      }
      db_required_tables_check: {
        Args: { _tables: string[] }
        Returns: {
          present: boolean
          tbl: string
        }[]
      }
      default_portal_id: { Args: Record<PropertyKey, never>; Returns: string }
      generate_user_ref: { Args: Record<PropertyKey, never>; Returns: string }
      has_portal_role: {
        Args: {
          _portal: string
          _role: Database["public"]["Enums"]["portal_role"]
          _uid: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_active_company: { Args: { _id: string }; Returns: boolean }
      is_active_provider: { Args: { _id: string }; Returns: boolean }
      is_admin_or_super: { Args: { _uid: string }; Returns: boolean }
      is_portal_member: {
        Args: { _portal: string; _uid: string }
        Returns: boolean
      }
      is_super_admin: { Args: { _uid: string }; Returns: boolean }
      mark_visitor_funnel_redirected: {
        Args: { p_session_id: string }
        Returns: boolean
      }
      normalize_phone: { Args: { p: string }; Returns: string }
      ops_job_finish: {
        Args: {
          _cooldown_seconds?: number
          _error?: string
          _failure_threshold?: number
          _metadata?: Json
          _run_id: string
          _status: string
        }
        Returns: undefined
      }
      ops_job_try_start: {
        Args: { _job: string; _stale_seconds?: number }
        Returns: {
          allowed: boolean
          reason: string
          run_id: string
        }[]
      }
      partners_self_update_is_safe: {
        Args: {
          _approved_at: string
          _approved_by: string
          _id: string
          _status: Database["public"]["Enums"]["partner_status"]
          _user_id: string
        }
        Returns: boolean
      }
      pgrst_reload_schema: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      purge_ip_blocklist: { Args: Record<PropertyKey, never>; Returns: number }
      purge_rate_limit_buckets: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      purge_visitantes_rastreio_old: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      purge_visitor_events_old: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      purge_visitor_funnel_sessions: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      purge_whatsapp_redirect_tokens: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      refresh_visitor_mvs: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      resolve_or_create_identity: {
        Args: {
          p_ecosystem_id?: string
          p_email: string
          p_name: string
          p_phone: string
        }
        Returns: string
      }
      stitch_visitor_identity: {
        Args: { p_user_id: string; p_visitor_id: string }
        Returns: number
      }
      user_portal_ids: { Args: { _uid: string }; Returns: string[] }
      wa_funnel_update_session: {
        Args: {
          p_answers?: Json
          p_completed?: boolean
          p_completed_at?: string
          p_current_step?: number
          p_id: string
          p_session_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "cliente"
        | "prestador"
        | "empresa"
        | "parceiro"
        | "admin_integrations"
        | "dev"
        | "super_admin"
      cart_payment_channel: "site" | "whatsapp" | "unknown"
      cart_payment_status:
        | "open"
        | "pending"
        | "paid"
        | "failed"
        | "cancelled"
        | "handoff"
      commission_type:
        | "fixo"
        | "percentual"
        | "recorrente"
        | "vitalicio"
        | "por_produto"
        | "por_categoria"
      license_status:
        | "active"
        | "suspended"
        | "expired"
        | "cancelled"
        | "trial"
        | "pending"
      license_type:
        | "master"
        | "franqueadora"
        | "licenciado"
        | "white_label"
        | "trial"
      material_kind:
        | "apresentacao"
        | "proposta"
        | "treinamento"
        | "material"
        | "link"
        | "download"
      partner_kind:
        | "afiliado"
        | "representante"
        | "parceiro_comercial"
        | "agencia"
        | "franqueado"
      partner_status: "pendente" | "aprovado" | "suspenso" | "bloqueado"
      plan_period: "month" | "year" | "project" | "custom"
      portal_role:
        | "super_admin"
        | "portal_admin"
        | "operator"
        | "commercial"
        | "client"
        | "provider"
        | "partner"
        | "franqueadora"
        | "gestor"
      seo_audit_kind: "seo_diff" | "legacy_links"
      seo_audit_status: "pending" | "approved" | "rejected"
      template_kind:
        | "landing_page"
        | "funnel"
        | "page"
        | "email"
        | "material"
        | "config"
      territory_exclusivity: "exclusivo" | "compartilhado"
      territory_scope: "cidade" | "regiao" | "estado" | "nacional"
      visitor_funnel_status:
        | "session_created"
        | "funnel_opened"
        | "funnel_started"
        | "cart_suggested"
        | "cart_accepted"
        | "cart_declined"
        | "form_submitted"
        | "whatsapp_redirected"
        | "abandoned"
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
    Enums: {
      app_role: [
        "admin",
        "cliente",
        "prestador",
        "empresa",
        "parceiro",
        "admin_integrations",
        "dev",
        "super_admin",
      ],
      cart_payment_channel: ["site", "whatsapp", "unknown"],
      cart_payment_status: [
        "open",
        "pending",
        "paid",
        "failed",
        "cancelled",
        "handoff",
      ],
      commission_type: [
        "fixo",
        "percentual",
        "recorrente",
        "vitalicio",
        "por_produto",
        "por_categoria",
      ],
      license_status: [
        "active",
        "suspended",
        "expired",
        "cancelled",
        "trial",
        "pending",
      ],
      license_type: [
        "master",
        "franqueadora",
        "licenciado",
        "white_label",
        "trial",
      ],
      material_kind: [
        "apresentacao",
        "proposta",
        "treinamento",
        "material",
        "link",
        "download",
      ],
      partner_kind: [
        "afiliado",
        "representante",
        "parceiro_comercial",
        "agencia",
        "franqueado",
      ],
      partner_status: ["pendente", "aprovado", "suspenso", "bloqueado"],
      plan_period: ["month", "year", "project", "custom"],
      portal_role: [
        "super_admin",
        "portal_admin",
        "operator",
        "commercial",
        "client",
        "provider",
        "partner",
        "franqueadora",
        "gestor",
      ],
      seo_audit_kind: ["seo_diff", "legacy_links"],
      seo_audit_status: ["pending", "approved", "rejected"],
      template_kind: [
        "landing_page",
        "funnel",
        "page",
        "email",
        "material",
        "config",
      ],
      territory_exclusivity: ["exclusivo", "compartilhado"],
      territory_scope: ["cidade", "regiao", "estado", "nacional"],
      visitor_funnel_status: [
        "session_created",
        "funnel_opened",
        "funnel_started",
        "cart_suggested",
        "cart_accepted",
        "cart_declined",
        "form_submitted",
        "whatsapp_redirected",
        "abandoned",
      ],
    },
  },
} as const
