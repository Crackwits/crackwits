import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_article_section_variant" AS ENUM('imagination', 'behind', 'refinement', 'purpose');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_article_section_variant" AS ENUM('imagination', 'behind', 'refinement', 'purpose');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_case_studies_sections_layout" AS ENUM('lead', 'feature', 'duo');
  CREATE TYPE "public"."enum_case_studies_category" AS ENUM('F&B', 'ENTERTAINMENT', 'FINANCE', 'REAL ESTATE', 'INDUSTRIAL', 'HEALTHCARE', 'RETAIL', 'HOME SERVICES');
  CREATE TYPE "public"."enum_case_studies_brand_board_kind" AS ENUM('tokens', 'image');
  CREATE TYPE "public"."enum_case_studies_brand_board_tokens_typeface" AS ENUM('Montserrat', 'Playfair Display', 'DM Serif Display', 'Cormorant Garamond', 'Fraunces', 'Space Grotesk', 'Syne', 'Manrope', 'Archivo Black', 'Unbounded', 'Outfit', 'Bricolage Grotesque', 'IBM Plex Sans Arabic');
  CREATE TYPE "public"."enum_case_studies_brand_board_tokens_pattern" AS ENUM('stripes', 'dots', 'grid', 'arcs', 'waves', 'diagonal');
  CREATE TYPE "public"."enum_case_studies_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__case_studies_v_version_sections_layout" AS ENUM('lead', 'feature', 'duo');
  CREATE TYPE "public"."enum__case_studies_v_version_category" AS ENUM('F&B', 'ENTERTAINMENT', 'FINANCE', 'REAL ESTATE', 'INDUSTRIAL', 'HEALTHCARE', 'RETAIL', 'HOME SERVICES');
  CREATE TYPE "public"."enum__case_studies_v_version_brand_board_kind" AS ENUM('tokens', 'image');
  CREATE TYPE "public"."enum__case_studies_v_version_brand_board_tokens_typeface" AS ENUM('Montserrat', 'Playfair Display', 'DM Serif Display', 'Cormorant Garamond', 'Fraunces', 'Space Grotesk', 'Syne', 'Manrope', 'Archivo Black', 'Unbounded', 'Outfit', 'Bricolage Grotesque', 'IBM Plex Sans Arabic');
  CREATE TYPE "public"."enum__case_studies_v_version_brand_board_tokens_pattern" AS ENUM('stripes', 'dots', 'grid', 'arcs', 'waves', 'diagonal');
  CREATE TYPE "public"."enum__case_studies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_insights_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__insights_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_team_members_group" AS ENUM('lead', 'team');
  CREATE TYPE "public"."enum_form_submissions_status" AS ENUM('new', 'contacted', 'archived');
  CREATE TYPE "public"."enum_users_roles" AS ENUM('admin', 'editor');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TABLE "pages_blocks_article_hero_title_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_article_hero_figure_captions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_article_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"figure_image_id" integer,
  	"figure_three_columns" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_article_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_article_section_heading_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_article_section_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_article_section_stories_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_article_section_stories_figure_captions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_article_section_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"reverse" boolean DEFAULT false,
  	"heading" varchar,
  	"figure_image_id" integer,
  	"figure_three_columns" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_article_section_wide_figure_captions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_article_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_article_section_variant",
  	"wide_figure_image_id" integer,
  	"wide_figure_three_columns" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_article_closing_heading_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_article_closing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_more_insights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'More Insights',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"insights_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_article_hero_title_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_hero_figure_captions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"figure_image_id" integer,
  	"figure_three_columns" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_section_heading_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_section_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_section_stories_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_section_stories_figure_captions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_section_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"reverse" boolean DEFAULT false,
  	"heading" varchar,
  	"figure_image_id" integer,
  	"figure_three_columns" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_section_wide_figure_captions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_article_section_variant",
  	"wide_figure_image_id" integer,
  	"wide_figure_three_columns" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_closing_heading_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_closing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_more_insights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'More Insights',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"insights_id" integer
  );
  
  CREATE TABLE "case_studies_overview" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "case_studies_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "case_studies_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"decimals" numeric DEFAULT 0,
  	"suffix" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "case_studies_brand_board_tokens_palette" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"hex" varchar
  );
  
  CREATE TABLE "case_studies_brand_board_tokens_voice" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "case_studies_brand_board_tokens_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "case_studies_sections_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "case_studies_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt" varchar,
  	"ai" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_browser_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "case_studies_blocks_browser" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt" varchar,
  	"url" varchar,
  	"headline" varchar,
  	"cta" varchar,
  	"ai" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_phone" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt" varchar,
  	"handle" varchar,
  	"caption" varchar,
  	"ai" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_blocks_poster" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"line" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "case_studies_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_case_studies_sections_layout" DEFAULT 'feature',
  	"title_line1" varchar,
  	"title_line2" varchar
  );
  
  CREATE TABLE "case_studies_review_notes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "case_studies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"category" "enum_case_studies_category",
  	"subtitle" varchar,
  	"thumbnail_id" integer,
  	"hover_image_id" integer,
  	"cover_image_id" integer,
  	"cover_ai" boolean DEFAULT false,
  	"brand_board_kind" "enum_case_studies_brand_board_kind" DEFAULT 'tokens',
  	"brand_board_image_id" integer,
  	"brand_board_tokens_wordmark" varchar,
  	"brand_board_tokens_typeface" "enum_case_studies_brand_board_tokens_typeface",
  	"brand_board_tokens_line" varchar,
  	"brand_board_tokens_pattern" "enum_case_studies_brand_board_tokens_pattern",
  	"outcome" varchar,
  	"needs_review" boolean DEFAULT false,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"slug" varchar,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_case_studies_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "case_studies_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"case_studies_id" integer
  );
  
  CREATE TABLE "_case_studies_v_version_overview" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"decimals" numeric DEFAULT 0,
  	"suffix" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_brand_board_tokens_palette" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"hex" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_brand_board_tokens_voice" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_brand_board_tokens_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_sections_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt" varchar,
  	"ai" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_browser_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_browser" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt" varchar,
  	"url" varchar,
  	"headline" varchar,
  	"cta" varchar,
  	"ai" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_phone" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt" varchar,
  	"handle" varchar,
  	"caption" varchar,
  	"ai" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_blocks_poster" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"line" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__case_studies_v_version_sections_layout" DEFAULT 'feature',
  	"title_line1" varchar,
  	"title_line2" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v_version_review_notes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_category" "enum__case_studies_v_version_category",
  	"version_subtitle" varchar,
  	"version_thumbnail_id" integer,
  	"version_hover_image_id" integer,
  	"version_cover_image_id" integer,
  	"version_cover_ai" boolean DEFAULT false,
  	"version_brand_board_kind" "enum__case_studies_v_version_brand_board_kind" DEFAULT 'tokens',
  	"version_brand_board_image_id" integer,
  	"version_brand_board_tokens_wordmark" varchar,
  	"version_brand_board_tokens_typeface" "enum__case_studies_v_version_brand_board_tokens_typeface",
  	"version_brand_board_tokens_line" varchar,
  	"version_brand_board_tokens_pattern" "enum__case_studies_v_version_brand_board_tokens_pattern",
  	"version_outcome" varchar,
  	"version_needs_review" boolean DEFAULT false,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_slug" varchar,
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__case_studies_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_case_studies_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"case_studies_id" integer
  );
  
  CREATE TABLE "insights" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"category" varchar,
  	"slug" varchar,
  	"published_date" timestamp(3) with time zone,
  	"excerpt" varchar,
  	"image_id" integer,
  	"hero_image_id" integer,
  	"hero_caption" varchar,
  	"body" jsonb,
  	"href" varchar,
  	"layout_page_id" integer,
  	"order" numeric DEFAULT 0,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_insights_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_insights_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_category" varchar,
  	"version_slug" varchar,
  	"version_published_date" timestamp(3) with time zone,
  	"version_excerpt" varchar,
  	"version_image_id" integer,
  	"version_hero_image_id" integer,
  	"version_hero_caption" varchar,
  	"version_body" jsonb,
  	"version_href" varchar,
  	"version_layout_page_id" integer,
  	"version_order" numeric DEFAULT 0,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__insights_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "services_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"video_id" integer NOT NULL,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "industries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"image_id" integer NOT NULL,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "partners" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer NOT NULL,
  	"width" numeric NOT NULL,
  	"height" numeric NOT NULL,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "team_members" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar NOT NULL,
  	"nickname" varchar,
  	"group" "enum_team_members_group" DEFAULT 'team' NOT NULL,
  	"photo_id" integer NOT NULL,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "legal_pages_sections_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "legal_pages_sections_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "legal_pages_sections_sub_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "legal_pages_sections_table_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "legal_pages_sections_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "legal_pages_sections_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "legal_pages_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"compact_bullets" boolean DEFAULT false,
  	"subheading" varchar
  );
  
  CREATE TABLE "legal_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"updated" varchar,
  	"intro" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "form_submissions_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"full_name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"status" "enum_form_submissions_status" DEFAULT 'new' NOT NULL,
  	"emailed" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"blur_data_u_r_l" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_hero_url" varchar,
  	"sizes_hero_width" numeric,
  	"sizes_hero_height" numeric,
  	"sizes_hero_mime_type" varchar,
  	"sizes_hero_filesize" numeric,
  	"sizes_hero_filename" varchar,
  	"sizes_og_url" varchar,
  	"sizes_og_width" numeric,
  	"sizes_og_height" numeric,
  	"sizes_og_mime_type" varchar,
  	"sizes_og_filesize" numeric,
  	"sizes_og_filename" varchar
  );
  
  CREATE TABLE "users_roles" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_users_roles",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"case_studies_id" integer
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"case_studies_id" integer,
  	"insights_id" integer,
  	"services_id" integer,
  	"industries_id" integer,
  	"partners_id" integer,
  	"testimonials_id" integer,
  	"team_members_id" integer,
  	"legal_pages_id" integer,
  	"form_submissions_id" integer,
  	"media_id" integer,
  	"users_id" integer,
  	"redirects_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"icon_id" integer NOT NULL
  );
  
  CREATE TABLE "site_settings_not_found_heading_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_not_found_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar DEFAULT 'Crackwits' NOT NULL,
  	"default_title" varchar NOT NULL,
  	"default_description" varchar NOT NULL,
  	"default_og_image_id" integer,
  	"contact_email" varchar NOT NULL,
  	"locations" varchar NOT NULL,
  	"founded_year" numeric DEFAULT 2020 NOT NULL,
  	"legal_name" varchar DEFAULT 'CRACKWITS™' NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer NOT NULL,
  	"emblem_id" integer NOT NULL,
  	"cta_label" varchar DEFAULT 'Work with us' NOT NULL,
  	"cta_href" varchar DEFAULT '/briefus' NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer_menu_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cta_line1" varchar NOT NULL,
  	"cta_line2" varchar NOT NULL,
  	"wordmark_id" integer NOT NULL,
  	"tagline" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_loader_greetings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "home_hero_lines_desktop" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "home_hero_lines_mobile" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "home_selected_work_title_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "home_selected_work_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"case_study_id" integer NOT NULL,
  	"label" varchar,
  	"image_id" integer NOT NULL,
  	"hover_image_id" integer,
  	"default_image_class" boolean DEFAULT false
  );
  
  CREATE TABLE "home_services_heading_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "home_testimonials_heading_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"showreel_id" integer NOT NULL,
  	"since_eyebrow" varchar NOT NULL,
  	"since_title" varchar NOT NULL,
  	"since_copy" varchar NOT NULL,
  	"selected_work_eyebrow" varchar NOT NULL,
  	"services_eyebrow" varchar NOT NULL,
  	"partners_eyebrow" varchar NOT NULL,
  	"partners_heading" varchar NOT NULL,
  	"testimonials_eyebrow" varchar NOT NULL,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_title_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_story_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_story_support_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE "about_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric NOT NULL,
  	"suffix" varchar,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "about_approach_heading_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_approach_cards_title_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_approach_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "about_lead_team_heading_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_lead_team_table_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_commitment_desktop_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_commitment_mobile_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"team_image_desktop_id" integer NOT NULL,
  	"team_image_mobile_id" integer NOT NULL,
  	"team_image_alt" varchar NOT NULL,
  	"story_eyebrow" varchar NOT NULL,
  	"stats_heading" varchar NOT NULL,
  	"approach_eyebrow" varchar NOT NULL,
  	"lead_team_eyebrow" varchar NOT NULL,
  	"commitment_eyebrow" varchar NOT NULL,
  	"commitment_text" varchar NOT NULL,
  	"commitment_support" varchar NOT NULL,
  	"commitment_cta_label" varchar NOT NULL,
  	"commitment_cta_href" varchar NOT NULL,
  	"commitment_image_id" integer NOT NULL,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "work_page_title_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "work_page_filters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "work_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "services_page_title_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "services_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"industries_heading" varchar NOT NULL,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "insights_page_title_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "insights_page_filters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "insights_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cursor_label" varchar DEFAULT 'View' NOT NULL,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "brief_form_service_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "brief_form_country_codes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "brief_form" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"services_heading" varchar NOT NULL,
  	"contact_heading" varchar NOT NULL,
  	"default_country_code" varchar DEFAULT '+961' NOT NULL,
  	"submit_label" varchar DEFAULT 'Submit' NOT NULL,
  	"sent_label" varchar DEFAULT 'Sent' NOT NULL,
  	"success_message" varchar NOT NULL,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "pages_blocks_article_hero_title_lines" ADD CONSTRAINT "pages_blocks_article_hero_title_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_article_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_hero_figure_captions" ADD CONSTRAINT "pages_blocks_article_hero_figure_captions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_article_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_hero" ADD CONSTRAINT "pages_blocks_article_hero_figure_image_id_media_id_fk" FOREIGN KEY ("figure_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_hero" ADD CONSTRAINT "pages_blocks_article_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_intro" ADD CONSTRAINT "pages_blocks_article_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_section_heading_lines" ADD CONSTRAINT "pages_blocks_article_section_heading_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_section_paragraphs" ADD CONSTRAINT "pages_blocks_article_section_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_section_stories_paragraphs" ADD CONSTRAINT "pages_blocks_article_section_stories_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_article_section_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_section_stories_figure_captions" ADD CONSTRAINT "pages_blocks_article_section_stories_figure_caption_f52f2f33_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_article_section_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_section_stories" ADD CONSTRAINT "pages_blocks_article_section_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_section_stories" ADD CONSTRAINT "pages_blocks_article_section_stories_figure_image_i_50f1bf91_fk" FOREIGN KEY ("figure_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_section_wide_figure_captions" ADD CONSTRAINT "pages_blocks_article_section_wide_figure_captions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_section" ADD CONSTRAINT "pages_blocks_article_section_wide_figure_image_id_media_id_fk" FOREIGN KEY ("wide_figure_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_section" ADD CONSTRAINT "pages_blocks_article_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_closing_heading_lines" ADD CONSTRAINT "pages_blocks_article_closing_heading_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_article_closing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_closing" ADD CONSTRAINT "pages_blocks_article_closing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_more_insights" ADD CONSTRAINT "pages_blocks_more_insights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_insights_fk" FOREIGN KEY ("insights_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_hero_title_lines" ADD CONSTRAINT "_pages_v_blocks_article_hero_title_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_article_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_hero_figure_captions" ADD CONSTRAINT "_pages_v_blocks_article_hero_figure_captions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_article_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_hero" ADD CONSTRAINT "_pages_v_blocks_article_hero_figure_image_id_media_id_fk" FOREIGN KEY ("figure_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_hero" ADD CONSTRAINT "_pages_v_blocks_article_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_intro" ADD CONSTRAINT "_pages_v_blocks_article_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_section_heading_lines" ADD CONSTRAINT "_pages_v_blocks_article_section_heading_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_section_paragraphs" ADD CONSTRAINT "_pages_v_blocks_article_section_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_section_stories_paragraphs" ADD CONSTRAINT "_pages_v_blocks_article_section_stories_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_article_section_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_section_stories_figure_captions" ADD CONSTRAINT "_pages_v_blocks_article_section_stories_figure_capt_0af1237f_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_article_section_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_section_stories" ADD CONSTRAINT "_pages_v_blocks_article_section_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_section_stories" ADD CONSTRAINT "_pages_v_blocks_article_section_stories_figure_imag_a8ad71d5_fk" FOREIGN KEY ("figure_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_section_wide_figure_captions" ADD CONSTRAINT "_pages_v_blocks_article_section_wide_figure_caption_c6d822d9_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_section" ADD CONSTRAINT "_pages_v_blocks_article_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_section" ADD CONSTRAINT "_pages_v_blocks_article_section_wide_figure_image_i_9adba02b_fk" FOREIGN KEY ("wide_figure_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_closing_heading_lines" ADD CONSTRAINT "_pages_v_blocks_article_closing_heading_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_article_closing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_closing" ADD CONSTRAINT "_pages_v_blocks_article_closing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_more_insights" ADD CONSTRAINT "_pages_v_blocks_more_insights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD CONSTRAINT "_pages_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_insights_fk" FOREIGN KEY ("insights_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_overview" ADD CONSTRAINT "case_studies_overview_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_services" ADD CONSTRAINT "case_studies_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_stats" ADD CONSTRAINT "case_studies_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_brand_board_tokens_palette" ADD CONSTRAINT "case_studies_brand_board_tokens_palette_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_brand_board_tokens_voice" ADD CONSTRAINT "case_studies_brand_board_tokens_voice_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_brand_board_tokens_images" ADD CONSTRAINT "case_studies_brand_board_tokens_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_brand_board_tokens_images" ADD CONSTRAINT "case_studies_brand_board_tokens_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_sections_body" ADD CONSTRAINT "case_studies_sections_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_image" ADD CONSTRAINT "case_studies_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_image" ADD CONSTRAINT "case_studies_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_browser_nav" ADD CONSTRAINT "case_studies_blocks_browser_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies_blocks_browser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_browser" ADD CONSTRAINT "case_studies_blocks_browser_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_browser" ADD CONSTRAINT "case_studies_blocks_browser_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_phone" ADD CONSTRAINT "case_studies_blocks_phone_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_phone" ADD CONSTRAINT "case_studies_blocks_phone_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_blocks_poster" ADD CONSTRAINT "case_studies_blocks_poster_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_sections" ADD CONSTRAINT "case_studies_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_review_notes" ADD CONSTRAINT "case_studies_review_notes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_hover_image_id_media_id_fk" FOREIGN KEY ("hover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_brand_board_image_id_media_id_fk" FOREIGN KEY ("brand_board_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_overview" ADD CONSTRAINT "_case_studies_v_version_overview_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_services" ADD CONSTRAINT "_case_studies_v_version_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_stats" ADD CONSTRAINT "_case_studies_v_version_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_brand_board_tokens_palette" ADD CONSTRAINT "_case_studies_v_version_brand_board_tokens_palette_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_brand_board_tokens_voice" ADD CONSTRAINT "_case_studies_v_version_brand_board_tokens_voice_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_brand_board_tokens_images" ADD CONSTRAINT "_case_studies_v_version_brand_board_tokens_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_brand_board_tokens_images" ADD CONSTRAINT "_case_studies_v_version_brand_board_tokens_images_i_f2f3d22c_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_sections_body" ADD CONSTRAINT "_case_studies_v_version_sections_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_version_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_image" ADD CONSTRAINT "_case_studies_v_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_image" ADD CONSTRAINT "_case_studies_v_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_browser_nav" ADD CONSTRAINT "_case_studies_v_blocks_browser_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v_blocks_browser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_browser" ADD CONSTRAINT "_case_studies_v_blocks_browser_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_browser" ADD CONSTRAINT "_case_studies_v_blocks_browser_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_phone" ADD CONSTRAINT "_case_studies_v_blocks_phone_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_phone" ADD CONSTRAINT "_case_studies_v_blocks_phone_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_blocks_poster" ADD CONSTRAINT "_case_studies_v_blocks_poster_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_sections" ADD CONSTRAINT "_case_studies_v_version_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_version_review_notes" ADD CONSTRAINT "_case_studies_v_version_review_notes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_parent_id_case_studies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."case_studies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_thumbnail_id_media_id_fk" FOREIGN KEY ("version_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_hover_image_id_media_id_fk" FOREIGN KEY ("version_hover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_brand_board_image_id_media_id_fk" FOREIGN KEY ("version_brand_board_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights" ADD CONSTRAINT "insights_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "insights" ADD CONSTRAINT "insights_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "insights" ADD CONSTRAINT "insights_layout_page_id_pages_id_fk" FOREIGN KEY ("layout_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "insights" ADD CONSTRAINT "insights_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_insights_v" ADD CONSTRAINT "_insights_v_parent_id_insights_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."insights"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_insights_v" ADD CONSTRAINT "_insights_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_insights_v" ADD CONSTRAINT "_insights_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_insights_v" ADD CONSTRAINT "_insights_v_version_layout_page_id_pages_id_fk" FOREIGN KEY ("version_layout_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_insights_v" ADD CONSTRAINT "_insights_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_tags" ADD CONSTRAINT "services_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "industries" ADD CONSTRAINT "industries_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "partners" ADD CONSTRAINT "partners_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_members" ADD CONSTRAINT "team_members_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "legal_pages_sections_paragraphs" ADD CONSTRAINT "legal_pages_sections_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_pages_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_pages_sections_bullets" ADD CONSTRAINT "legal_pages_sections_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_pages_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_pages_sections_sub_bullets" ADD CONSTRAINT "legal_pages_sections_sub_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_pages_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_pages_sections_table_columns" ADD CONSTRAINT "legal_pages_sections_table_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_pages_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_pages_sections_table_rows_cells" ADD CONSTRAINT "legal_pages_sections_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_pages_sections_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_pages_sections_table_rows" ADD CONSTRAINT "legal_pages_sections_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_pages_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_pages_sections" ADD CONSTRAINT "legal_pages_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_services" ADD CONSTRAINT "form_submissions_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_roles" ADD CONSTRAINT "users_roles_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_insights_fk" FOREIGN KEY ("insights_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_industries_fk" FOREIGN KEY ("industries_id") REFERENCES "public"."industries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_team_members_fk" FOREIGN KEY ("team_members_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_legal_pages_fk" FOREIGN KEY ("legal_pages_id") REFERENCES "public"."legal_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_social_links" ADD CONSTRAINT "site_settings_social_links_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_social_links" ADD CONSTRAINT "site_settings_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_not_found_heading_lines" ADD CONSTRAINT "site_settings_not_found_heading_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_not_found_links" ADD CONSTRAINT "site_settings_not_found_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_default_og_image_id_media_id_fk" FOREIGN KEY ("default_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_nav_items" ADD CONSTRAINT "header_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_emblem_id_media_id_fk" FOREIGN KEY ("emblem_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_legal_links" ADD CONSTRAINT "footer_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_menu_legal_links" ADD CONSTRAINT "footer_menu_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer" ADD CONSTRAINT "footer_wordmark_id_media_id_fk" FOREIGN KEY ("wordmark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_loader_greetings" ADD CONSTRAINT "home_loader_greetings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_hero_lines_desktop" ADD CONSTRAINT "home_hero_lines_desktop_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_hero_lines_mobile" ADD CONSTRAINT "home_hero_lines_mobile_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_selected_work_title_lines" ADD CONSTRAINT "home_selected_work_title_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_selected_work_items" ADD CONSTRAINT "home_selected_work_items_case_study_id_case_studies_id_fk" FOREIGN KEY ("case_study_id") REFERENCES "public"."case_studies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_selected_work_items" ADD CONSTRAINT "home_selected_work_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_selected_work_items" ADD CONSTRAINT "home_selected_work_items_hover_image_id_media_id_fk" FOREIGN KEY ("hover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_selected_work_items" ADD CONSTRAINT "home_selected_work_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_services_heading_lines" ADD CONSTRAINT "home_services_heading_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_testimonials_heading_lines" ADD CONSTRAINT "home_testimonials_heading_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_showreel_id_media_id_fk" FOREIGN KEY ("showreel_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_title_lines" ADD CONSTRAINT "about_title_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_story_lines" ADD CONSTRAINT "about_story_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_story_support_lines" ADD CONSTRAINT "about_story_support_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_carousel" ADD CONSTRAINT "about_carousel_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_carousel" ADD CONSTRAINT "about_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_stats" ADD CONSTRAINT "about_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_approach_heading_lines" ADD CONSTRAINT "about_approach_heading_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_approach_cards_title_lines" ADD CONSTRAINT "about_approach_cards_title_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_approach_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_approach_cards" ADD CONSTRAINT "about_approach_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_lead_team_heading_lines" ADD CONSTRAINT "about_lead_team_heading_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_lead_team_table_columns" ADD CONSTRAINT "about_lead_team_table_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_commitment_desktop_lines" ADD CONSTRAINT "about_commitment_desktop_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_commitment_mobile_lines" ADD CONSTRAINT "about_commitment_mobile_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about" ADD CONSTRAINT "about_team_image_desktop_id_media_id_fk" FOREIGN KEY ("team_image_desktop_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about" ADD CONSTRAINT "about_team_image_mobile_id_media_id_fk" FOREIGN KEY ("team_image_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about" ADD CONSTRAINT "about_commitment_image_id_media_id_fk" FOREIGN KEY ("commitment_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about" ADD CONSTRAINT "about_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "work_page_title_lines" ADD CONSTRAINT "work_page_title_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."work_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "work_page_filters" ADD CONSTRAINT "work_page_filters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."work_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "work_page" ADD CONSTRAINT "work_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_page_title_lines" ADD CONSTRAINT "services_page_title_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_page" ADD CONSTRAINT "services_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "insights_page_title_lines" ADD CONSTRAINT "insights_page_title_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_page_filters" ADD CONSTRAINT "insights_page_filters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_page" ADD CONSTRAINT "insights_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "brief_form_service_options" ADD CONSTRAINT "brief_form_service_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brief_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brief_form_country_codes" ADD CONSTRAINT "brief_form_country_codes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."brief_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brief_form" ADD CONSTRAINT "brief_form_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_article_hero_title_lines_order_idx" ON "pages_blocks_article_hero_title_lines" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_hero_title_lines_parent_id_idx" ON "pages_blocks_article_hero_title_lines" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_hero_figure_captions_order_idx" ON "pages_blocks_article_hero_figure_captions" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_hero_figure_captions_parent_id_idx" ON "pages_blocks_article_hero_figure_captions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_hero_order_idx" ON "pages_blocks_article_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_hero_parent_id_idx" ON "pages_blocks_article_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_hero_path_idx" ON "pages_blocks_article_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_article_hero_figure_figure_image_idx" ON "pages_blocks_article_hero" USING btree ("figure_image_id");
  CREATE INDEX "pages_blocks_article_intro_order_idx" ON "pages_blocks_article_intro" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_intro_parent_id_idx" ON "pages_blocks_article_intro" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_intro_path_idx" ON "pages_blocks_article_intro" USING btree ("_path");
  CREATE INDEX "pages_blocks_article_section_heading_lines_order_idx" ON "pages_blocks_article_section_heading_lines" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_section_heading_lines_parent_id_idx" ON "pages_blocks_article_section_heading_lines" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_section_paragraphs_order_idx" ON "pages_blocks_article_section_paragraphs" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_section_paragraphs_parent_id_idx" ON "pages_blocks_article_section_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_section_stories_paragraphs_order_idx" ON "pages_blocks_article_section_stories_paragraphs" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_section_stories_paragraphs_parent_id_idx" ON "pages_blocks_article_section_stories_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_section_stories_figure_captions_order_idx" ON "pages_blocks_article_section_stories_figure_captions" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_section_stories_figure_captio_c0b02ad7_idx" ON "pages_blocks_article_section_stories_figure_captions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_section_stories_order_idx" ON "pages_blocks_article_section_stories" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_section_stories_parent_id_idx" ON "pages_blocks_article_section_stories" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_section_stories_figure_figure_image_idx" ON "pages_blocks_article_section_stories" USING btree ("figure_image_id");
  CREATE INDEX "pages_blocks_article_section_wide_figure_captions_order_idx" ON "pages_blocks_article_section_wide_figure_captions" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_section_wide_figure_captions_parent_id_idx" ON "pages_blocks_article_section_wide_figure_captions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_section_order_idx" ON "pages_blocks_article_section" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_section_parent_id_idx" ON "pages_blocks_article_section" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_section_path_idx" ON "pages_blocks_article_section" USING btree ("_path");
  CREATE INDEX "pages_blocks_article_section_wide_figure_wide_figure_ima_idx" ON "pages_blocks_article_section" USING btree ("wide_figure_image_id");
  CREATE INDEX "pages_blocks_article_closing_heading_lines_order_idx" ON "pages_blocks_article_closing_heading_lines" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_closing_heading_lines_parent_id_idx" ON "pages_blocks_article_closing_heading_lines" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_closing_order_idx" ON "pages_blocks_article_closing" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_closing_parent_id_idx" ON "pages_blocks_article_closing" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_closing_path_idx" ON "pages_blocks_article_closing" USING btree ("_path");
  CREATE INDEX "pages_blocks_more_insights_order_idx" ON "pages_blocks_more_insights" USING btree ("_order");
  CREATE INDEX "pages_blocks_more_insights_parent_id_idx" ON "pages_blocks_more_insights" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_more_insights_path_idx" ON "pages_blocks_more_insights" USING btree ("_path");
  CREATE INDEX "pages_blocks_rich_text_order_idx" ON "pages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_parent_id_idx" ON "pages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_path_idx" ON "pages_blocks_rich_text" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_insights_id_idx" ON "pages_rels" USING btree ("insights_id");
  CREATE INDEX "_pages_v_blocks_article_hero_title_lines_order_idx" ON "_pages_v_blocks_article_hero_title_lines" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_hero_title_lines_parent_id_idx" ON "_pages_v_blocks_article_hero_title_lines" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_hero_figure_captions_order_idx" ON "_pages_v_blocks_article_hero_figure_captions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_hero_figure_captions_parent_id_idx" ON "_pages_v_blocks_article_hero_figure_captions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_hero_order_idx" ON "_pages_v_blocks_article_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_hero_parent_id_idx" ON "_pages_v_blocks_article_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_hero_path_idx" ON "_pages_v_blocks_article_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_article_hero_figure_figure_image_idx" ON "_pages_v_blocks_article_hero" USING btree ("figure_image_id");
  CREATE INDEX "_pages_v_blocks_article_intro_order_idx" ON "_pages_v_blocks_article_intro" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_intro_parent_id_idx" ON "_pages_v_blocks_article_intro" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_intro_path_idx" ON "_pages_v_blocks_article_intro" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_article_section_heading_lines_order_idx" ON "_pages_v_blocks_article_section_heading_lines" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_section_heading_lines_parent_id_idx" ON "_pages_v_blocks_article_section_heading_lines" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_section_paragraphs_order_idx" ON "_pages_v_blocks_article_section_paragraphs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_section_paragraphs_parent_id_idx" ON "_pages_v_blocks_article_section_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_section_stories_paragraphs_order_idx" ON "_pages_v_blocks_article_section_stories_paragraphs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_section_stories_paragraphs_3c19383e_idx" ON "_pages_v_blocks_article_section_stories_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_section_stories_figure_cap_d1deba57_idx" ON "_pages_v_blocks_article_section_stories_figure_captions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_section_stories_figure_cap_1387b4cb_idx" ON "_pages_v_blocks_article_section_stories_figure_captions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_section_stories_order_idx" ON "_pages_v_blocks_article_section_stories" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_section_stories_parent_id_idx" ON "_pages_v_blocks_article_section_stories" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_section_stories_figure_figure_im_idx" ON "_pages_v_blocks_article_section_stories" USING btree ("figure_image_id");
  CREATE INDEX "_pages_v_blocks_article_section_wide_figure_captions_order_idx" ON "_pages_v_blocks_article_section_wide_figure_captions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_section_wide_figure_captio_3c7ec761_idx" ON "_pages_v_blocks_article_section_wide_figure_captions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_section_order_idx" ON "_pages_v_blocks_article_section" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_section_parent_id_idx" ON "_pages_v_blocks_article_section" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_section_path_idx" ON "_pages_v_blocks_article_section" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_article_section_wide_figure_wide_figure__idx" ON "_pages_v_blocks_article_section" USING btree ("wide_figure_image_id");
  CREATE INDEX "_pages_v_blocks_article_closing_heading_lines_order_idx" ON "_pages_v_blocks_article_closing_heading_lines" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_closing_heading_lines_parent_id_idx" ON "_pages_v_blocks_article_closing_heading_lines" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_closing_order_idx" ON "_pages_v_blocks_article_closing" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_closing_parent_id_idx" ON "_pages_v_blocks_article_closing" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_closing_path_idx" ON "_pages_v_blocks_article_closing" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_more_insights_order_idx" ON "_pages_v_blocks_more_insights" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_more_insights_parent_id_idx" ON "_pages_v_blocks_more_insights" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_more_insights_path_idx" ON "_pages_v_blocks_more_insights" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_rich_text_order_idx" ON "_pages_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_parent_id_idx" ON "_pages_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_path_idx" ON "_pages_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_insights_id_idx" ON "_pages_v_rels" USING btree ("insights_id");
  CREATE INDEX "case_studies_overview_order_idx" ON "case_studies_overview" USING btree ("_order");
  CREATE INDEX "case_studies_overview_parent_id_idx" ON "case_studies_overview" USING btree ("_parent_id");
  CREATE INDEX "case_studies_services_order_idx" ON "case_studies_services" USING btree ("_order");
  CREATE INDEX "case_studies_services_parent_id_idx" ON "case_studies_services" USING btree ("_parent_id");
  CREATE INDEX "case_studies_stats_order_idx" ON "case_studies_stats" USING btree ("_order");
  CREATE INDEX "case_studies_stats_parent_id_idx" ON "case_studies_stats" USING btree ("_parent_id");
  CREATE INDEX "case_studies_brand_board_tokens_palette_order_idx" ON "case_studies_brand_board_tokens_palette" USING btree ("_order");
  CREATE INDEX "case_studies_brand_board_tokens_palette_parent_id_idx" ON "case_studies_brand_board_tokens_palette" USING btree ("_parent_id");
  CREATE INDEX "case_studies_brand_board_tokens_voice_order_idx" ON "case_studies_brand_board_tokens_voice" USING btree ("_order");
  CREATE INDEX "case_studies_brand_board_tokens_voice_parent_id_idx" ON "case_studies_brand_board_tokens_voice" USING btree ("_parent_id");
  CREATE INDEX "case_studies_brand_board_tokens_images_order_idx" ON "case_studies_brand_board_tokens_images" USING btree ("_order");
  CREATE INDEX "case_studies_brand_board_tokens_images_parent_id_idx" ON "case_studies_brand_board_tokens_images" USING btree ("_parent_id");
  CREATE INDEX "case_studies_brand_board_tokens_images_image_idx" ON "case_studies_brand_board_tokens_images" USING btree ("image_id");
  CREATE INDEX "case_studies_sections_body_order_idx" ON "case_studies_sections_body" USING btree ("_order");
  CREATE INDEX "case_studies_sections_body_parent_id_idx" ON "case_studies_sections_body" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_image_order_idx" ON "case_studies_blocks_image" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_image_parent_id_idx" ON "case_studies_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_image_path_idx" ON "case_studies_blocks_image" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_image_image_idx" ON "case_studies_blocks_image" USING btree ("image_id");
  CREATE INDEX "case_studies_blocks_browser_nav_order_idx" ON "case_studies_blocks_browser_nav" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_browser_nav_parent_id_idx" ON "case_studies_blocks_browser_nav" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_browser_order_idx" ON "case_studies_blocks_browser" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_browser_parent_id_idx" ON "case_studies_blocks_browser" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_browser_path_idx" ON "case_studies_blocks_browser" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_browser_image_idx" ON "case_studies_blocks_browser" USING btree ("image_id");
  CREATE INDEX "case_studies_blocks_phone_order_idx" ON "case_studies_blocks_phone" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_phone_parent_id_idx" ON "case_studies_blocks_phone" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_phone_path_idx" ON "case_studies_blocks_phone" USING btree ("_path");
  CREATE INDEX "case_studies_blocks_phone_image_idx" ON "case_studies_blocks_phone" USING btree ("image_id");
  CREATE INDEX "case_studies_blocks_poster_order_idx" ON "case_studies_blocks_poster" USING btree ("_order");
  CREATE INDEX "case_studies_blocks_poster_parent_id_idx" ON "case_studies_blocks_poster" USING btree ("_parent_id");
  CREATE INDEX "case_studies_blocks_poster_path_idx" ON "case_studies_blocks_poster" USING btree ("_path");
  CREATE INDEX "case_studies_sections_order_idx" ON "case_studies_sections" USING btree ("_order");
  CREATE INDEX "case_studies_sections_parent_id_idx" ON "case_studies_sections" USING btree ("_parent_id");
  CREATE INDEX "case_studies_review_notes_order_idx" ON "case_studies_review_notes" USING btree ("_order");
  CREATE INDEX "case_studies_review_notes_parent_id_idx" ON "case_studies_review_notes" USING btree ("_parent_id");
  CREATE INDEX "case_studies_thumbnail_idx" ON "case_studies" USING btree ("thumbnail_id");
  CREATE INDEX "case_studies_hover_image_idx" ON "case_studies" USING btree ("hover_image_id");
  CREATE INDEX "case_studies_cover_cover_image_idx" ON "case_studies" USING btree ("cover_image_id");
  CREATE INDEX "case_studies_brand_board_brand_board_image_idx" ON "case_studies" USING btree ("brand_board_image_id");
  CREATE INDEX "case_studies_meta_meta_image_idx" ON "case_studies" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "case_studies_slug_idx" ON "case_studies" USING btree ("slug");
  CREATE INDEX "case_studies_order_idx" ON "case_studies" USING btree ("order");
  CREATE INDEX "case_studies_updated_at_idx" ON "case_studies" USING btree ("updated_at");
  CREATE INDEX "case_studies_created_at_idx" ON "case_studies" USING btree ("created_at");
  CREATE INDEX "case_studies__status_idx" ON "case_studies" USING btree ("_status");
  CREATE INDEX "case_studies_rels_order_idx" ON "case_studies_rels" USING btree ("order");
  CREATE INDEX "case_studies_rels_parent_idx" ON "case_studies_rels" USING btree ("parent_id");
  CREATE INDEX "case_studies_rels_path_idx" ON "case_studies_rels" USING btree ("path");
  CREATE INDEX "case_studies_rels_case_studies_id_idx" ON "case_studies_rels" USING btree ("case_studies_id");
  CREATE INDEX "_case_studies_v_version_overview_order_idx" ON "_case_studies_v_version_overview" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_overview_parent_id_idx" ON "_case_studies_v_version_overview" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_services_order_idx" ON "_case_studies_v_version_services" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_services_parent_id_idx" ON "_case_studies_v_version_services" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_stats_order_idx" ON "_case_studies_v_version_stats" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_stats_parent_id_idx" ON "_case_studies_v_version_stats" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_brand_board_tokens_palette_order_idx" ON "_case_studies_v_version_brand_board_tokens_palette" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_brand_board_tokens_palette_8958d5e1_idx" ON "_case_studies_v_version_brand_board_tokens_palette" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_brand_board_tokens_voice_order_idx" ON "_case_studies_v_version_brand_board_tokens_voice" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_brand_board_tokens_voice_parent_id_idx" ON "_case_studies_v_version_brand_board_tokens_voice" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_brand_board_tokens_images_order_idx" ON "_case_studies_v_version_brand_board_tokens_images" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_brand_board_tokens_images_parent_id_idx" ON "_case_studies_v_version_brand_board_tokens_images" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_brand_board_tokens_images_image_idx" ON "_case_studies_v_version_brand_board_tokens_images" USING btree ("image_id");
  CREATE INDEX "_case_studies_v_version_sections_body_order_idx" ON "_case_studies_v_version_sections_body" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_sections_body_parent_id_idx" ON "_case_studies_v_version_sections_body" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_image_order_idx" ON "_case_studies_v_blocks_image" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_image_parent_id_idx" ON "_case_studies_v_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_image_path_idx" ON "_case_studies_v_blocks_image" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_image_image_idx" ON "_case_studies_v_blocks_image" USING btree ("image_id");
  CREATE INDEX "_case_studies_v_blocks_browser_nav_order_idx" ON "_case_studies_v_blocks_browser_nav" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_browser_nav_parent_id_idx" ON "_case_studies_v_blocks_browser_nav" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_browser_order_idx" ON "_case_studies_v_blocks_browser" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_browser_parent_id_idx" ON "_case_studies_v_blocks_browser" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_browser_path_idx" ON "_case_studies_v_blocks_browser" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_browser_image_idx" ON "_case_studies_v_blocks_browser" USING btree ("image_id");
  CREATE INDEX "_case_studies_v_blocks_phone_order_idx" ON "_case_studies_v_blocks_phone" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_phone_parent_id_idx" ON "_case_studies_v_blocks_phone" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_phone_path_idx" ON "_case_studies_v_blocks_phone" USING btree ("_path");
  CREATE INDEX "_case_studies_v_blocks_phone_image_idx" ON "_case_studies_v_blocks_phone" USING btree ("image_id");
  CREATE INDEX "_case_studies_v_blocks_poster_order_idx" ON "_case_studies_v_blocks_poster" USING btree ("_order");
  CREATE INDEX "_case_studies_v_blocks_poster_parent_id_idx" ON "_case_studies_v_blocks_poster" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_blocks_poster_path_idx" ON "_case_studies_v_blocks_poster" USING btree ("_path");
  CREATE INDEX "_case_studies_v_version_sections_order_idx" ON "_case_studies_v_version_sections" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_sections_parent_id_idx" ON "_case_studies_v_version_sections" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_version_review_notes_order_idx" ON "_case_studies_v_version_review_notes" USING btree ("_order");
  CREATE INDEX "_case_studies_v_version_review_notes_parent_id_idx" ON "_case_studies_v_version_review_notes" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_parent_idx" ON "_case_studies_v" USING btree ("parent_id");
  CREATE INDEX "_case_studies_v_version_version_thumbnail_idx" ON "_case_studies_v" USING btree ("version_thumbnail_id");
  CREATE INDEX "_case_studies_v_version_version_hover_image_idx" ON "_case_studies_v" USING btree ("version_hover_image_id");
  CREATE INDEX "_case_studies_v_version_cover_version_cover_image_idx" ON "_case_studies_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_case_studies_v_version_brand_board_version_brand_board__idx" ON "_case_studies_v" USING btree ("version_brand_board_image_id");
  CREATE INDEX "_case_studies_v_version_meta_version_meta_image_idx" ON "_case_studies_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_case_studies_v_version_version_slug_idx" ON "_case_studies_v" USING btree ("version_slug");
  CREATE INDEX "_case_studies_v_version_version_order_idx" ON "_case_studies_v" USING btree ("version_order");
  CREATE INDEX "_case_studies_v_version_version_updated_at_idx" ON "_case_studies_v" USING btree ("version_updated_at");
  CREATE INDEX "_case_studies_v_version_version_created_at_idx" ON "_case_studies_v" USING btree ("version_created_at");
  CREATE INDEX "_case_studies_v_version_version__status_idx" ON "_case_studies_v" USING btree ("version__status");
  CREATE INDEX "_case_studies_v_created_at_idx" ON "_case_studies_v" USING btree ("created_at");
  CREATE INDEX "_case_studies_v_updated_at_idx" ON "_case_studies_v" USING btree ("updated_at");
  CREATE INDEX "_case_studies_v_latest_idx" ON "_case_studies_v" USING btree ("latest");
  CREATE INDEX "_case_studies_v_autosave_idx" ON "_case_studies_v" USING btree ("autosave");
  CREATE INDEX "_case_studies_v_rels_order_idx" ON "_case_studies_v_rels" USING btree ("order");
  CREATE INDEX "_case_studies_v_rels_parent_idx" ON "_case_studies_v_rels" USING btree ("parent_id");
  CREATE INDEX "_case_studies_v_rels_path_idx" ON "_case_studies_v_rels" USING btree ("path");
  CREATE INDEX "_case_studies_v_rels_case_studies_id_idx" ON "_case_studies_v_rels" USING btree ("case_studies_id");
  CREATE UNIQUE INDEX "insights_slug_idx" ON "insights" USING btree ("slug");
  CREATE INDEX "insights_image_idx" ON "insights" USING btree ("image_id");
  CREATE INDEX "insights_hero_image_idx" ON "insights" USING btree ("hero_image_id");
  CREATE INDEX "insights_layout_page_idx" ON "insights" USING btree ("layout_page_id");
  CREATE INDEX "insights_order_idx" ON "insights" USING btree ("order");
  CREATE INDEX "insights_meta_meta_image_idx" ON "insights" USING btree ("meta_image_id");
  CREATE INDEX "insights_updated_at_idx" ON "insights" USING btree ("updated_at");
  CREATE INDEX "insights_created_at_idx" ON "insights" USING btree ("created_at");
  CREATE INDEX "insights__status_idx" ON "insights" USING btree ("_status");
  CREATE INDEX "_insights_v_parent_idx" ON "_insights_v" USING btree ("parent_id");
  CREATE INDEX "_insights_v_version_version_slug_idx" ON "_insights_v" USING btree ("version_slug");
  CREATE INDEX "_insights_v_version_version_image_idx" ON "_insights_v" USING btree ("version_image_id");
  CREATE INDEX "_insights_v_version_version_hero_image_idx" ON "_insights_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_insights_v_version_version_layout_page_idx" ON "_insights_v" USING btree ("version_layout_page_id");
  CREATE INDEX "_insights_v_version_version_order_idx" ON "_insights_v" USING btree ("version_order");
  CREATE INDEX "_insights_v_version_meta_version_meta_image_idx" ON "_insights_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_insights_v_version_version_updated_at_idx" ON "_insights_v" USING btree ("version_updated_at");
  CREATE INDEX "_insights_v_version_version_created_at_idx" ON "_insights_v" USING btree ("version_created_at");
  CREATE INDEX "_insights_v_version_version__status_idx" ON "_insights_v" USING btree ("version__status");
  CREATE INDEX "_insights_v_created_at_idx" ON "_insights_v" USING btree ("created_at");
  CREATE INDEX "_insights_v_updated_at_idx" ON "_insights_v" USING btree ("updated_at");
  CREATE INDEX "_insights_v_latest_idx" ON "_insights_v" USING btree ("latest");
  CREATE INDEX "_insights_v_autosave_idx" ON "_insights_v" USING btree ("autosave");
  CREATE INDEX "services_tags_order_idx" ON "services_tags" USING btree ("_order");
  CREATE INDEX "services_tags_parent_id_idx" ON "services_tags" USING btree ("_parent_id");
  CREATE INDEX "services_video_idx" ON "services" USING btree ("video_id");
  CREATE INDEX "services_order_idx" ON "services" USING btree ("order");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "industries_image_idx" ON "industries" USING btree ("image_id");
  CREATE INDEX "industries_order_idx" ON "industries" USING btree ("order");
  CREATE INDEX "industries_updated_at_idx" ON "industries" USING btree ("updated_at");
  CREATE INDEX "industries_created_at_idx" ON "industries" USING btree ("created_at");
  CREATE INDEX "partners_logo_idx" ON "partners" USING btree ("logo_id");
  CREATE INDEX "partners_order_idx" ON "partners" USING btree ("order");
  CREATE INDEX "partners_updated_at_idx" ON "partners" USING btree ("updated_at");
  CREATE INDEX "partners_created_at_idx" ON "partners" USING btree ("created_at");
  CREATE INDEX "testimonials_order_idx" ON "testimonials" USING btree ("order");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE INDEX "team_members_photo_idx" ON "team_members" USING btree ("photo_id");
  CREATE INDEX "team_members_order_idx" ON "team_members" USING btree ("order");
  CREATE INDEX "team_members_updated_at_idx" ON "team_members" USING btree ("updated_at");
  CREATE INDEX "team_members_created_at_idx" ON "team_members" USING btree ("created_at");
  CREATE INDEX "legal_pages_sections_paragraphs_order_idx" ON "legal_pages_sections_paragraphs" USING btree ("_order");
  CREATE INDEX "legal_pages_sections_paragraphs_parent_id_idx" ON "legal_pages_sections_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "legal_pages_sections_bullets_order_idx" ON "legal_pages_sections_bullets" USING btree ("_order");
  CREATE INDEX "legal_pages_sections_bullets_parent_id_idx" ON "legal_pages_sections_bullets" USING btree ("_parent_id");
  CREATE INDEX "legal_pages_sections_sub_bullets_order_idx" ON "legal_pages_sections_sub_bullets" USING btree ("_order");
  CREATE INDEX "legal_pages_sections_sub_bullets_parent_id_idx" ON "legal_pages_sections_sub_bullets" USING btree ("_parent_id");
  CREATE INDEX "legal_pages_sections_table_columns_order_idx" ON "legal_pages_sections_table_columns" USING btree ("_order");
  CREATE INDEX "legal_pages_sections_table_columns_parent_id_idx" ON "legal_pages_sections_table_columns" USING btree ("_parent_id");
  CREATE INDEX "legal_pages_sections_table_rows_cells_order_idx" ON "legal_pages_sections_table_rows_cells" USING btree ("_order");
  CREATE INDEX "legal_pages_sections_table_rows_cells_parent_id_idx" ON "legal_pages_sections_table_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "legal_pages_sections_table_rows_order_idx" ON "legal_pages_sections_table_rows" USING btree ("_order");
  CREATE INDEX "legal_pages_sections_table_rows_parent_id_idx" ON "legal_pages_sections_table_rows" USING btree ("_parent_id");
  CREATE INDEX "legal_pages_sections_order_idx" ON "legal_pages_sections" USING btree ("_order");
  CREATE INDEX "legal_pages_sections_parent_id_idx" ON "legal_pages_sections" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "legal_pages_slug_idx" ON "legal_pages" USING btree ("slug");
  CREATE INDEX "legal_pages_updated_at_idx" ON "legal_pages" USING btree ("updated_at");
  CREATE INDEX "legal_pages_created_at_idx" ON "legal_pages" USING btree ("created_at");
  CREATE INDEX "form_submissions_services_order_idx" ON "form_submissions_services" USING btree ("_order");
  CREATE INDEX "form_submissions_services_parent_id_idx" ON "form_submissions_services" USING btree ("_parent_id");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "media" USING btree ("sizes_hero_filename");
  CREATE INDEX "media_sizes_og_sizes_og_filename_idx" ON "media" USING btree ("sizes_og_filename");
  CREATE INDEX "users_roles_order_idx" ON "users_roles" USING btree ("order");
  CREATE INDEX "users_roles_parent_idx" ON "users_roles" USING btree ("parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE INDEX "redirects_rels_case_studies_id_idx" ON "redirects_rels" USING btree ("case_studies_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_case_studies_id_idx" ON "payload_locked_documents_rels" USING btree ("case_studies_id");
  CREATE INDEX "payload_locked_documents_rels_insights_id_idx" ON "payload_locked_documents_rels" USING btree ("insights_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_industries_id_idx" ON "payload_locked_documents_rels" USING btree ("industries_id");
  CREATE INDEX "payload_locked_documents_rels_partners_id_idx" ON "payload_locked_documents_rels" USING btree ("partners_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_team_members_id_idx" ON "payload_locked_documents_rels" USING btree ("team_members_id");
  CREATE INDEX "payload_locked_documents_rels_legal_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("legal_pages_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "site_settings_social_links_order_idx" ON "site_settings_social_links" USING btree ("_order");
  CREATE INDEX "site_settings_social_links_parent_id_idx" ON "site_settings_social_links" USING btree ("_parent_id");
  CREATE INDEX "site_settings_social_links_icon_idx" ON "site_settings_social_links" USING btree ("icon_id");
  CREATE INDEX "site_settings_not_found_heading_lines_order_idx" ON "site_settings_not_found_heading_lines" USING btree ("_order");
  CREATE INDEX "site_settings_not_found_heading_lines_parent_id_idx" ON "site_settings_not_found_heading_lines" USING btree ("_parent_id");
  CREATE INDEX "site_settings_not_found_links_order_idx" ON "site_settings_not_found_links" USING btree ("_order");
  CREATE INDEX "site_settings_not_found_links_parent_id_idx" ON "site_settings_not_found_links" USING btree ("_parent_id");
  CREATE INDEX "site_settings_default_og_image_idx" ON "site_settings" USING btree ("default_og_image_id");
  CREATE INDEX "header_nav_items_order_idx" ON "header_nav_items" USING btree ("_order");
  CREATE INDEX "header_nav_items_parent_id_idx" ON "header_nav_items" USING btree ("_parent_id");
  CREATE INDEX "header_logo_idx" ON "header" USING btree ("logo_id");
  CREATE INDEX "header_emblem_idx" ON "header" USING btree ("emblem_id");
  CREATE INDEX "footer_legal_links_order_idx" ON "footer_legal_links" USING btree ("_order");
  CREATE INDEX "footer_legal_links_parent_id_idx" ON "footer_legal_links" USING btree ("_parent_id");
  CREATE INDEX "footer_menu_legal_links_order_idx" ON "footer_menu_legal_links" USING btree ("_order");
  CREATE INDEX "footer_menu_legal_links_parent_id_idx" ON "footer_menu_legal_links" USING btree ("_parent_id");
  CREATE INDEX "footer_wordmark_idx" ON "footer" USING btree ("wordmark_id");
  CREATE INDEX "home_loader_greetings_order_idx" ON "home_loader_greetings" USING btree ("_order");
  CREATE INDEX "home_loader_greetings_parent_id_idx" ON "home_loader_greetings" USING btree ("_parent_id");
  CREATE INDEX "home_hero_lines_desktop_order_idx" ON "home_hero_lines_desktop" USING btree ("_order");
  CREATE INDEX "home_hero_lines_desktop_parent_id_idx" ON "home_hero_lines_desktop" USING btree ("_parent_id");
  CREATE INDEX "home_hero_lines_mobile_order_idx" ON "home_hero_lines_mobile" USING btree ("_order");
  CREATE INDEX "home_hero_lines_mobile_parent_id_idx" ON "home_hero_lines_mobile" USING btree ("_parent_id");
  CREATE INDEX "home_selected_work_title_lines_order_idx" ON "home_selected_work_title_lines" USING btree ("_order");
  CREATE INDEX "home_selected_work_title_lines_parent_id_idx" ON "home_selected_work_title_lines" USING btree ("_parent_id");
  CREATE INDEX "home_selected_work_items_order_idx" ON "home_selected_work_items" USING btree ("_order");
  CREATE INDEX "home_selected_work_items_parent_id_idx" ON "home_selected_work_items" USING btree ("_parent_id");
  CREATE INDEX "home_selected_work_items_case_study_idx" ON "home_selected_work_items" USING btree ("case_study_id");
  CREATE INDEX "home_selected_work_items_image_idx" ON "home_selected_work_items" USING btree ("image_id");
  CREATE INDEX "home_selected_work_items_hover_image_idx" ON "home_selected_work_items" USING btree ("hover_image_id");
  CREATE INDEX "home_services_heading_lines_order_idx" ON "home_services_heading_lines" USING btree ("_order");
  CREATE INDEX "home_services_heading_lines_parent_id_idx" ON "home_services_heading_lines" USING btree ("_parent_id");
  CREATE INDEX "home_testimonials_heading_lines_order_idx" ON "home_testimonials_heading_lines" USING btree ("_order");
  CREATE INDEX "home_testimonials_heading_lines_parent_id_idx" ON "home_testimonials_heading_lines" USING btree ("_parent_id");
  CREATE INDEX "home_showreel_idx" ON "home" USING btree ("showreel_id");
  CREATE INDEX "home_meta_meta_image_idx" ON "home" USING btree ("meta_image_id");
  CREATE INDEX "about_title_lines_order_idx" ON "about_title_lines" USING btree ("_order");
  CREATE INDEX "about_title_lines_parent_id_idx" ON "about_title_lines" USING btree ("_parent_id");
  CREATE INDEX "about_story_lines_order_idx" ON "about_story_lines" USING btree ("_order");
  CREATE INDEX "about_story_lines_parent_id_idx" ON "about_story_lines" USING btree ("_parent_id");
  CREATE INDEX "about_story_support_lines_order_idx" ON "about_story_support_lines" USING btree ("_order");
  CREATE INDEX "about_story_support_lines_parent_id_idx" ON "about_story_support_lines" USING btree ("_parent_id");
  CREATE INDEX "about_carousel_order_idx" ON "about_carousel" USING btree ("_order");
  CREATE INDEX "about_carousel_parent_id_idx" ON "about_carousel" USING btree ("_parent_id");
  CREATE INDEX "about_carousel_image_idx" ON "about_carousel" USING btree ("image_id");
  CREATE INDEX "about_stats_order_idx" ON "about_stats" USING btree ("_order");
  CREATE INDEX "about_stats_parent_id_idx" ON "about_stats" USING btree ("_parent_id");
  CREATE INDEX "about_approach_heading_lines_order_idx" ON "about_approach_heading_lines" USING btree ("_order");
  CREATE INDEX "about_approach_heading_lines_parent_id_idx" ON "about_approach_heading_lines" USING btree ("_parent_id");
  CREATE INDEX "about_approach_cards_title_lines_order_idx" ON "about_approach_cards_title_lines" USING btree ("_order");
  CREATE INDEX "about_approach_cards_title_lines_parent_id_idx" ON "about_approach_cards_title_lines" USING btree ("_parent_id");
  CREATE INDEX "about_approach_cards_order_idx" ON "about_approach_cards" USING btree ("_order");
  CREATE INDEX "about_approach_cards_parent_id_idx" ON "about_approach_cards" USING btree ("_parent_id");
  CREATE INDEX "about_lead_team_heading_lines_order_idx" ON "about_lead_team_heading_lines" USING btree ("_order");
  CREATE INDEX "about_lead_team_heading_lines_parent_id_idx" ON "about_lead_team_heading_lines" USING btree ("_parent_id");
  CREATE INDEX "about_lead_team_table_columns_order_idx" ON "about_lead_team_table_columns" USING btree ("_order");
  CREATE INDEX "about_lead_team_table_columns_parent_id_idx" ON "about_lead_team_table_columns" USING btree ("_parent_id");
  CREATE INDEX "about_commitment_desktop_lines_order_idx" ON "about_commitment_desktop_lines" USING btree ("_order");
  CREATE INDEX "about_commitment_desktop_lines_parent_id_idx" ON "about_commitment_desktop_lines" USING btree ("_parent_id");
  CREATE INDEX "about_commitment_mobile_lines_order_idx" ON "about_commitment_mobile_lines" USING btree ("_order");
  CREATE INDEX "about_commitment_mobile_lines_parent_id_idx" ON "about_commitment_mobile_lines" USING btree ("_parent_id");
  CREATE INDEX "about_team_image_desktop_idx" ON "about" USING btree ("team_image_desktop_id");
  CREATE INDEX "about_team_image_mobile_idx" ON "about" USING btree ("team_image_mobile_id");
  CREATE INDEX "about_commitment_commitment_image_idx" ON "about" USING btree ("commitment_image_id");
  CREATE INDEX "about_meta_meta_image_idx" ON "about" USING btree ("meta_image_id");
  CREATE INDEX "work_page_title_lines_order_idx" ON "work_page_title_lines" USING btree ("_order");
  CREATE INDEX "work_page_title_lines_parent_id_idx" ON "work_page_title_lines" USING btree ("_parent_id");
  CREATE INDEX "work_page_filters_order_idx" ON "work_page_filters" USING btree ("_order");
  CREATE INDEX "work_page_filters_parent_id_idx" ON "work_page_filters" USING btree ("_parent_id");
  CREATE INDEX "work_page_meta_meta_image_idx" ON "work_page" USING btree ("meta_image_id");
  CREATE INDEX "services_page_title_lines_order_idx" ON "services_page_title_lines" USING btree ("_order");
  CREATE INDEX "services_page_title_lines_parent_id_idx" ON "services_page_title_lines" USING btree ("_parent_id");
  CREATE INDEX "services_page_meta_meta_image_idx" ON "services_page" USING btree ("meta_image_id");
  CREATE INDEX "insights_page_title_lines_order_idx" ON "insights_page_title_lines" USING btree ("_order");
  CREATE INDEX "insights_page_title_lines_parent_id_idx" ON "insights_page_title_lines" USING btree ("_parent_id");
  CREATE INDEX "insights_page_filters_order_idx" ON "insights_page_filters" USING btree ("_order");
  CREATE INDEX "insights_page_filters_parent_id_idx" ON "insights_page_filters" USING btree ("_parent_id");
  CREATE INDEX "insights_page_meta_meta_image_idx" ON "insights_page" USING btree ("meta_image_id");
  CREATE INDEX "brief_form_service_options_order_idx" ON "brief_form_service_options" USING btree ("_order");
  CREATE INDEX "brief_form_service_options_parent_id_idx" ON "brief_form_service_options" USING btree ("_parent_id");
  CREATE INDEX "brief_form_country_codes_order_idx" ON "brief_form_country_codes" USING btree ("_order");
  CREATE INDEX "brief_form_country_codes_parent_id_idx" ON "brief_form_country_codes" USING btree ("_parent_id");
  CREATE INDEX "brief_form_meta_meta_image_idx" ON "brief_form" USING btree ("meta_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_article_hero_title_lines" CASCADE;
  DROP TABLE "pages_blocks_article_hero_figure_captions" CASCADE;
  DROP TABLE "pages_blocks_article_hero" CASCADE;
  DROP TABLE "pages_blocks_article_intro" CASCADE;
  DROP TABLE "pages_blocks_article_section_heading_lines" CASCADE;
  DROP TABLE "pages_blocks_article_section_paragraphs" CASCADE;
  DROP TABLE "pages_blocks_article_section_stories_paragraphs" CASCADE;
  DROP TABLE "pages_blocks_article_section_stories_figure_captions" CASCADE;
  DROP TABLE "pages_blocks_article_section_stories" CASCADE;
  DROP TABLE "pages_blocks_article_section_wide_figure_captions" CASCADE;
  DROP TABLE "pages_blocks_article_section" CASCADE;
  DROP TABLE "pages_blocks_article_closing_heading_lines" CASCADE;
  DROP TABLE "pages_blocks_article_closing" CASCADE;
  DROP TABLE "pages_blocks_more_insights" CASCADE;
  DROP TABLE "pages_blocks_rich_text" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_article_hero_title_lines" CASCADE;
  DROP TABLE "_pages_v_blocks_article_hero_figure_captions" CASCADE;
  DROP TABLE "_pages_v_blocks_article_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_article_intro" CASCADE;
  DROP TABLE "_pages_v_blocks_article_section_heading_lines" CASCADE;
  DROP TABLE "_pages_v_blocks_article_section_paragraphs" CASCADE;
  DROP TABLE "_pages_v_blocks_article_section_stories_paragraphs" CASCADE;
  DROP TABLE "_pages_v_blocks_article_section_stories_figure_captions" CASCADE;
  DROP TABLE "_pages_v_blocks_article_section_stories" CASCADE;
  DROP TABLE "_pages_v_blocks_article_section_wide_figure_captions" CASCADE;
  DROP TABLE "_pages_v_blocks_article_section" CASCADE;
  DROP TABLE "_pages_v_blocks_article_closing_heading_lines" CASCADE;
  DROP TABLE "_pages_v_blocks_article_closing" CASCADE;
  DROP TABLE "_pages_v_blocks_more_insights" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "case_studies_overview" CASCADE;
  DROP TABLE "case_studies_services" CASCADE;
  DROP TABLE "case_studies_stats" CASCADE;
  DROP TABLE "case_studies_brand_board_tokens_palette" CASCADE;
  DROP TABLE "case_studies_brand_board_tokens_voice" CASCADE;
  DROP TABLE "case_studies_brand_board_tokens_images" CASCADE;
  DROP TABLE "case_studies_sections_body" CASCADE;
  DROP TABLE "case_studies_blocks_image" CASCADE;
  DROP TABLE "case_studies_blocks_browser_nav" CASCADE;
  DROP TABLE "case_studies_blocks_browser" CASCADE;
  DROP TABLE "case_studies_blocks_phone" CASCADE;
  DROP TABLE "case_studies_blocks_poster" CASCADE;
  DROP TABLE "case_studies_sections" CASCADE;
  DROP TABLE "case_studies_review_notes" CASCADE;
  DROP TABLE "case_studies" CASCADE;
  DROP TABLE "case_studies_rels" CASCADE;
  DROP TABLE "_case_studies_v_version_overview" CASCADE;
  DROP TABLE "_case_studies_v_version_services" CASCADE;
  DROP TABLE "_case_studies_v_version_stats" CASCADE;
  DROP TABLE "_case_studies_v_version_brand_board_tokens_palette" CASCADE;
  DROP TABLE "_case_studies_v_version_brand_board_tokens_voice" CASCADE;
  DROP TABLE "_case_studies_v_version_brand_board_tokens_images" CASCADE;
  DROP TABLE "_case_studies_v_version_sections_body" CASCADE;
  DROP TABLE "_case_studies_v_blocks_image" CASCADE;
  DROP TABLE "_case_studies_v_blocks_browser_nav" CASCADE;
  DROP TABLE "_case_studies_v_blocks_browser" CASCADE;
  DROP TABLE "_case_studies_v_blocks_phone" CASCADE;
  DROP TABLE "_case_studies_v_blocks_poster" CASCADE;
  DROP TABLE "_case_studies_v_version_sections" CASCADE;
  DROP TABLE "_case_studies_v_version_review_notes" CASCADE;
  DROP TABLE "_case_studies_v" CASCADE;
  DROP TABLE "_case_studies_v_rels" CASCADE;
  DROP TABLE "insights" CASCADE;
  DROP TABLE "_insights_v" CASCADE;
  DROP TABLE "services_tags" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "industries" CASCADE;
  DROP TABLE "partners" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "team_members" CASCADE;
  DROP TABLE "legal_pages_sections_paragraphs" CASCADE;
  DROP TABLE "legal_pages_sections_bullets" CASCADE;
  DROP TABLE "legal_pages_sections_sub_bullets" CASCADE;
  DROP TABLE "legal_pages_sections_table_columns" CASCADE;
  DROP TABLE "legal_pages_sections_table_rows_cells" CASCADE;
  DROP TABLE "legal_pages_sections_table_rows" CASCADE;
  DROP TABLE "legal_pages_sections" CASCADE;
  DROP TABLE "legal_pages" CASCADE;
  DROP TABLE "form_submissions_services" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_roles" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_settings_social_links" CASCADE;
  DROP TABLE "site_settings_not_found_heading_lines" CASCADE;
  DROP TABLE "site_settings_not_found_links" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "header_nav_items" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "footer_legal_links" CASCADE;
  DROP TABLE "footer_menu_legal_links" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "home_loader_greetings" CASCADE;
  DROP TABLE "home_hero_lines_desktop" CASCADE;
  DROP TABLE "home_hero_lines_mobile" CASCADE;
  DROP TABLE "home_selected_work_title_lines" CASCADE;
  DROP TABLE "home_selected_work_items" CASCADE;
  DROP TABLE "home_services_heading_lines" CASCADE;
  DROP TABLE "home_testimonials_heading_lines" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "about_title_lines" CASCADE;
  DROP TABLE "about_story_lines" CASCADE;
  DROP TABLE "about_story_support_lines" CASCADE;
  DROP TABLE "about_carousel" CASCADE;
  DROP TABLE "about_stats" CASCADE;
  DROP TABLE "about_approach_heading_lines" CASCADE;
  DROP TABLE "about_approach_cards_title_lines" CASCADE;
  DROP TABLE "about_approach_cards" CASCADE;
  DROP TABLE "about_lead_team_heading_lines" CASCADE;
  DROP TABLE "about_lead_team_table_columns" CASCADE;
  DROP TABLE "about_commitment_desktop_lines" CASCADE;
  DROP TABLE "about_commitment_mobile_lines" CASCADE;
  DROP TABLE "about" CASCADE;
  DROP TABLE "work_page_title_lines" CASCADE;
  DROP TABLE "work_page_filters" CASCADE;
  DROP TABLE "work_page" CASCADE;
  DROP TABLE "services_page_title_lines" CASCADE;
  DROP TABLE "services_page" CASCADE;
  DROP TABLE "insights_page_title_lines" CASCADE;
  DROP TABLE "insights_page_filters" CASCADE;
  DROP TABLE "insights_page" CASCADE;
  DROP TABLE "brief_form_service_options" CASCADE;
  DROP TABLE "brief_form_country_codes" CASCADE;
  DROP TABLE "brief_form" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_article_section_variant";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_article_section_variant";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_case_studies_sections_layout";
  DROP TYPE "public"."enum_case_studies_category";
  DROP TYPE "public"."enum_case_studies_brand_board_kind";
  DROP TYPE "public"."enum_case_studies_brand_board_tokens_typeface";
  DROP TYPE "public"."enum_case_studies_brand_board_tokens_pattern";
  DROP TYPE "public"."enum_case_studies_status";
  DROP TYPE "public"."enum__case_studies_v_version_sections_layout";
  DROP TYPE "public"."enum__case_studies_v_version_category";
  DROP TYPE "public"."enum__case_studies_v_version_brand_board_kind";
  DROP TYPE "public"."enum__case_studies_v_version_brand_board_tokens_typeface";
  DROP TYPE "public"."enum__case_studies_v_version_brand_board_tokens_pattern";
  DROP TYPE "public"."enum__case_studies_v_version_status";
  DROP TYPE "public"."enum_insights_status";
  DROP TYPE "public"."enum__insights_v_version_status";
  DROP TYPE "public"."enum_team_members_group";
  DROP TYPE "public"."enum_form_submissions_status";
  DROP TYPE "public"."enum_users_roles";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";`)
}
