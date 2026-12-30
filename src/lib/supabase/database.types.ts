export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string;
          slug: string;
          title: string;
          subtitle: string | null;
          summary: string;
          description: string;
          role: string;
          category: string;
          status: 'concept' | 'in_progress' | 'completed';
          cover_storage_key: string | null;
          cover_alt: string | null;
          cover_width: number | null;
          cover_height: number | null;
          technologies: string[];
          highlights: string[];
          repository_url: string | null;
          live_url: string | null;
          featured: boolean;
          published: boolean;
          sort_order: number;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          subtitle?: string | null;
          summary: string;
          description: string;
          role: string;
          category: string;
          status: 'concept' | 'in_progress' | 'completed';
          cover_storage_key?: string | null;
          cover_alt?: string | null;
          cover_width?: number | null;
          cover_height?: number | null;
          technologies?: string[];
          highlights?: string[];
          repository_url?: string | null;
          live_url?: string | null;
          featured?: boolean;
          published?: boolean;
          sort_order?: number;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['projects']['Insert']>;
        Relationships: [];
      };
      credentials: {
        Row: {
          id: string;
          slug: string;
          credential_type:
            | 'Experience Letter'
            | 'Recommendation Letter'
            | 'Certificate of Appreciation';
          issuer_context: 'academic' | 'company' | 'other';
          title: string;
          issuer: string;
          signatory: string | null;
          reference_code: string | null;
          department: string | null;
          role: string | null;
          issued_at: string;
          period_label: string | null;
          period_start: string | null;
          period_end: string | null;
          summary: string;
          highlights: string[];
          preview_storage_key: string | null;
          preview_alt: string | null;
          preview_width: number | null;
          preview_height: number | null;
          document_storage_key: string | null;
          orientation: 'portrait' | 'landscape';
          published: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          credential_type:
            | 'Experience Letter'
            | 'Recommendation Letter'
            | 'Certificate of Appreciation';
          issuer_context: 'academic' | 'company' | 'other';
          title: string;
          issuer: string;
          signatory?: string | null;
          reference_code?: string | null;
          department?: string | null;
          role?: string | null;
          issued_at: string;
          period_label?: string | null;
          period_start?: string | null;
          period_end?: string | null;
          summary: string;
          highlights?: string[];
          preview_storage_key?: string | null;
          preview_alt?: string | null;
          preview_width?: number | null;
          preview_height?: number | null;
          document_storage_key?: string | null;
          orientation: 'portrait' | 'landscape';
          published?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['credentials']['Insert']>;
        Relationships: [];
      };
      blog_categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          content_style: 'technical' | 'lifestyle';
          description: string | null;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          content_style: 'technical' | 'lifestyle';
          description?: string | null;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['blog_categories']['Insert']>;
        Relationships: [];
      };
      blog_posts: {
        Row: {
          id: string;
          category_id: string;
          slug: string;
          title: string;
          excerpt: string;
          status: 'draft' | 'published' | 'archived';
          published_at: string | null;
          read_time_minutes: number | null;
          overview: string | null;
          key_points: string[];
          takeaways: string[];
          cover_storage_key: string | null;
          cover_alt: string | null;
          seo_title: string | null;
          seo_description: string | null;
          featured: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          category_id: string;
          slug: string;
          title: string;
          excerpt: string;
          status?: 'draft' | 'published' | 'archived';
          published_at?: string | null;
          read_time_minutes?: number | null;
          overview?: string | null;
          key_points?: string[];
          takeaways?: string[];
          cover_storage_key?: string | null;
          cover_alt?: string | null;
          seo_title?: string | null;
          seo_description?: string | null;
          featured?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['blog_posts']['Insert']>;
        Relationships: [
          {
            foreignKeyName: 'blog_posts_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'blog_categories';
            referencedColumns: ['id'];
          },
        ];
      };
      blog_content_blocks: {
        Row: {
          id: string;
          post_id: string;
          position: number;
          block_type:
            | 'paragraph'
            | 'heading'
            | 'quote'
            | 'image'
            | 'link'
            | 'list'
            | 'code';
          payload: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          post_id: string;
          position: number;
          block_type:
            | 'paragraph'
            | 'heading'
            | 'quote'
            | 'image'
            | 'link'
            | 'list'
            | 'code';
          payload: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['blog_content_blocks']['Insert']>;
        Relationships: [
          {
            foreignKeyName: 'blog_content_blocks_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'blog_posts';
            referencedColumns: ['id'];
          },
        ];
      };
      blog_tags: {
        Row: {
          id: string;
          name: string;
          slug: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['blog_tags']['Insert']>;
        Relationships: [];
      };
      blog_post_tags: {
        Row: {
          post_id: string;
          tag_id: string;
        };
        Insert: {
          post_id: string;
          tag_id: string;
        };
        Update: Partial<Database['public']['Tables']['blog_post_tags']['Insert']>;
        Relationships: [
          {
            foreignKeyName: 'blog_post_tags_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'blog_posts';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'blog_post_tags_tag_id_fkey';
            columns: ['tag_id'];
            isOneToOne: false;
            referencedRelation: 'blog_tags';
            referencedColumns: ['id'];
          },
        ];
      };
      blog_comments: {
        Row: {
          id: string;
          post_id: string;
          author_name: string;
          body: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          post_id: string;
          author_name: string;
          body: string;
          created_at?: string;
        };
        Update: Partial<Database['public']['Tables']['blog_comments']['Insert']>;
        Relationships: [
          {
            foreignKeyName: 'blog_comments_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'blog_posts';
            referencedColumns: ['id'];
          },
        ];
      };
      contact_submissions: {
        Row: {
          id: string;
          name: string;
          email: string;
          subject: string;
          message: string;
          status: 'new' | 'read' | 'replied' | 'archived';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          subject: string;
          message: string;
          status?: 'new' | 'read' | 'replied' | 'archived';
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['contact_submissions']['Insert']>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
  private: {
    Tables: {
      portfolio_owners: {
        Row: {
          user_id: string;
          created_at: string;
        };
        Insert: {
          user_id: string;
          created_at?: string;
        };
        Update: Partial<Database['private']['Tables']['portfolio_owners']['Insert']>;
        Relationships: [];
      };
      blog_commenter_private: {
        Row: {
          comment_id: string;
          email: string;
          created_at: string;
        };
        Insert: {
          comment_id: string;
          email: string;
          created_at?: string;
        };
        Update: Partial<Database['private']['Tables']['blog_commenter_private']['Insert']>;
        Relationships: [
          {
            foreignKeyName: 'blog_commenter_private_comment_id_fkey';
            columns: ['comment_id'];
            isOneToOne: true;
            referencedRelation: 'blog_comments';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_portfolio_owner: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
