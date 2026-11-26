import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_insights_blocks_article_section_variant" AS ENUM('imagination', 'behind', 'refinement', 'purpose');
  CREATE TYPE "public"."enum__insights_v_blocks_article_section_variant" AS ENUM('imagination', 'behind', 'refinement', 'purpose');
  CREATE TABLE "insights_blocks_article_hero_title_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "insights_blocks_article_hero_figure_captions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "insights_blocks_article_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"figure_image_id" integer,
  	"figure_three_columns" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "insights_blocks_article_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "insights_blocks_article_section_heading_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "insights_blocks_article_section_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "insights_blocks_article_section_stories_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "insights_blocks_article_section_stories_figure_captions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "insights_blocks_article_section_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"reverse" boolean DEFAULT false,
  	"heading" varchar,
  	"figure_image_id" integer,
  	"figure_three_columns" boolean DEFAULT false
  );
  
  CREATE TABLE "insights_blocks_article_section_wide_figure_captions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "insights_blocks_article_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_insights_blocks_article_section_variant",
  	"wide_figure_image_id" integer,
  	"wide_figure_three_columns" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "insights_blocks_article_closing_heading_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "insights_blocks_article_closing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "insights_blocks_more_insights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'More Insights',
  	"block_name" varchar
  );
  
  CREATE TABLE "insights_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "insights_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"insights_id" integer
  );
  
  CREATE TABLE "_insights_v_blocks_article_hero_title_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_insights_v_blocks_article_hero_figure_captions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_insights_v_blocks_article_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"figure_image_id" integer,
  	"figure_three_columns" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_insights_v_blocks_article_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_insights_v_blocks_article_section_heading_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_insights_v_blocks_article_section_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_insights_v_blocks_article_section_stories_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_insights_v_blocks_article_section_stories_figure_captions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_insights_v_blocks_article_section_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"reverse" boolean DEFAULT false,
  	"heading" varchar,
  	"figure_image_id" integer,
  	"figure_three_columns" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_insights_v_blocks_article_section_wide_figure_captions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_insights_v_blocks_article_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__insights_v_blocks_article_section_variant",
  	"wide_figure_image_id" integer,
  	"wide_figure_three_columns" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_insights_v_blocks_article_closing_heading_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_insights_v_blocks_article_closing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_insights_v_blocks_more_insights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'More Insights',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_insights_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_insights_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"insights_id" integer
  );
  
  ALTER TABLE "insights" DROP CONSTRAINT "insights_layout_page_id_pages_id_fk";
  
  ALTER TABLE "_insights_v" DROP CONSTRAINT "_insights_v_version_layout_page_id_pages_id_fk";
  
  DROP INDEX "insights_layout_page_idx";
  DROP INDEX "_insights_v_version_version_layout_page_idx";
  ALTER TABLE "insights_blocks_article_hero_title_lines" ADD CONSTRAINT "insights_blocks_article_hero_title_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights_blocks_article_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_hero_figure_captions" ADD CONSTRAINT "insights_blocks_article_hero_figure_captions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights_blocks_article_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_hero" ADD CONSTRAINT "insights_blocks_article_hero_figure_image_id_media_id_fk" FOREIGN KEY ("figure_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_hero" ADD CONSTRAINT "insights_blocks_article_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_intro" ADD CONSTRAINT "insights_blocks_article_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_section_heading_lines" ADD CONSTRAINT "insights_blocks_article_section_heading_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_section_paragraphs" ADD CONSTRAINT "insights_blocks_article_section_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_section_stories_paragraphs" ADD CONSTRAINT "insights_blocks_article_section_stories_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights_blocks_article_section_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_section_stories_figure_captions" ADD CONSTRAINT "insights_blocks_article_section_stories_figure_capt_621b82c0_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights_blocks_article_section_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_section_stories" ADD CONSTRAINT "insights_blocks_article_section_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_section_stories" ADD CONSTRAINT "insights_blocks_article_section_stories_figure_imag_ea8b36d0_fk" FOREIGN KEY ("figure_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_section_wide_figure_captions" ADD CONSTRAINT "insights_blocks_article_section_wide_figure_caption_860be970_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_section" ADD CONSTRAINT "insights_blocks_article_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_section" ADD CONSTRAINT "insights_blocks_article_section_wide_figure_image_i_272f1480_fk" FOREIGN KEY ("wide_figure_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_closing_heading_lines" ADD CONSTRAINT "insights_blocks_article_closing_heading_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights_blocks_article_closing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_blocks_article_closing" ADD CONSTRAINT "insights_blocks_article_closing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_blocks_more_insights" ADD CONSTRAINT "insights_blocks_more_insights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_blocks_rich_text" ADD CONSTRAINT "insights_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_rels" ADD CONSTRAINT "insights_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_rels" ADD CONSTRAINT "insights_rels_insights_fk" FOREIGN KEY ("insights_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_hero_title_lines" ADD CONSTRAINT "_insights_v_blocks_article_hero_title_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v_blocks_article_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_hero_figure_captions" ADD CONSTRAINT "_insights_v_blocks_article_hero_figure_captions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v_blocks_article_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_hero" ADD CONSTRAINT "_insights_v_blocks_article_hero_figure_image_id_media_id_fk" FOREIGN KEY ("figure_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_hero" ADD CONSTRAINT "_insights_v_blocks_article_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_intro" ADD CONSTRAINT "_insights_v_blocks_article_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_section_heading_lines" ADD CONSTRAINT "_insights_v_blocks_article_section_heading_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_section_paragraphs" ADD CONSTRAINT "_insights_v_blocks_article_section_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_section_stories_paragraphs" ADD CONSTRAINT "_insights_v_blocks_article_section_stories_paragrap_2f09a0ef_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v_blocks_article_section_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_section_stories_figure_captions" ADD CONSTRAINT "_insights_v_blocks_article_section_stories_figure_c_e3320112_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v_blocks_article_section_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_section_stories" ADD CONSTRAINT "_insights_v_blocks_article_section_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_section_stories" ADD CONSTRAINT "_insights_v_blocks_article_section_stories_figure_i_72f25f56_fk" FOREIGN KEY ("figure_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_section_wide_figure_captions" ADD CONSTRAINT "_insights_v_blocks_article_section_wide_figure_capt_9015dcea_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v_blocks_article_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_section" ADD CONSTRAINT "_insights_v_blocks_article_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_section" ADD CONSTRAINT "_insights_v_blocks_article_section_wide_figure_imag_264d7abe_fk" FOREIGN KEY ("wide_figure_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_closing_heading_lines" ADD CONSTRAINT "_insights_v_blocks_article_closing_heading_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v_blocks_article_closing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_article_closing" ADD CONSTRAINT "_insights_v_blocks_article_closing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_more_insights" ADD CONSTRAINT "_insights_v_blocks_more_insights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_blocks_rich_text" ADD CONSTRAINT "_insights_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insights_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_rels" ADD CONSTRAINT "_insights_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_insights_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insights_v_rels" ADD CONSTRAINT "_insights_v_rels_insights_fk" FOREIGN KEY ("insights_id") REFERENCES "public"."insights"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "insights_blocks_article_hero_title_lines_order_idx" ON "insights_blocks_article_hero_title_lines" USING btree ("_order");
  CREATE INDEX "insights_blocks_article_hero_title_lines_parent_id_idx" ON "insights_blocks_article_hero_title_lines" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_article_hero_figure_captions_order_idx" ON "insights_blocks_article_hero_figure_captions" USING btree ("_order");
  CREATE INDEX "insights_blocks_article_hero_figure_captions_parent_id_idx" ON "insights_blocks_article_hero_figure_captions" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_article_hero_order_idx" ON "insights_blocks_article_hero" USING btree ("_order");
  CREATE INDEX "insights_blocks_article_hero_parent_id_idx" ON "insights_blocks_article_hero" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_article_hero_path_idx" ON "insights_blocks_article_hero" USING btree ("_path");
  CREATE INDEX "insights_blocks_article_hero_figure_figure_image_idx" ON "insights_blocks_article_hero" USING btree ("figure_image_id");
  CREATE INDEX "insights_blocks_article_intro_order_idx" ON "insights_blocks_article_intro" USING btree ("_order");
  CREATE INDEX "insights_blocks_article_intro_parent_id_idx" ON "insights_blocks_article_intro" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_article_intro_path_idx" ON "insights_blocks_article_intro" USING btree ("_path");
  CREATE INDEX "insights_blocks_article_section_heading_lines_order_idx" ON "insights_blocks_article_section_heading_lines" USING btree ("_order");
  CREATE INDEX "insights_blocks_article_section_heading_lines_parent_id_idx" ON "insights_blocks_article_section_heading_lines" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_article_section_paragraphs_order_idx" ON "insights_blocks_article_section_paragraphs" USING btree ("_order");
  CREATE INDEX "insights_blocks_article_section_paragraphs_parent_id_idx" ON "insights_blocks_article_section_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_article_section_stories_paragraphs_order_idx" ON "insights_blocks_article_section_stories_paragraphs" USING btree ("_order");
  CREATE INDEX "insights_blocks_article_section_stories_paragraphs_4024a951_idx" ON "insights_blocks_article_section_stories_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_article_section_stories_figure_cap_e7492986_idx" ON "insights_blocks_article_section_stories_figure_captions" USING btree ("_order");
  CREATE INDEX "insights_blocks_article_section_stories_figure_cap_e5830a2e_idx" ON "insights_blocks_article_section_stories_figure_captions" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_article_section_stories_order_idx" ON "insights_blocks_article_section_stories" USING btree ("_order");
  CREATE INDEX "insights_blocks_article_section_stories_parent_id_idx" ON "insights_blocks_article_section_stories" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_article_section_stories_figure_figure_im_idx" ON "insights_blocks_article_section_stories" USING btree ("figure_image_id");
  CREATE INDEX "insights_blocks_article_section_wide_figure_captions_order_idx" ON "insights_blocks_article_section_wide_figure_captions" USING btree ("_order");
  CREATE INDEX "insights_blocks_article_section_wide_figure_captio_cad0b25e_idx" ON "insights_blocks_article_section_wide_figure_captions" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_article_section_order_idx" ON "insights_blocks_article_section" USING btree ("_order");
  CREATE INDEX "insights_blocks_article_section_parent_id_idx" ON "insights_blocks_article_section" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_article_section_path_idx" ON "insights_blocks_article_section" USING btree ("_path");
  CREATE INDEX "insights_blocks_article_section_wide_figure_wide_figure__idx" ON "insights_blocks_article_section" USING btree ("wide_figure_image_id");
  CREATE INDEX "insights_blocks_article_closing_heading_lines_order_idx" ON "insights_blocks_article_closing_heading_lines" USING btree ("_order");
  CREATE INDEX "insights_blocks_article_closing_heading_lines_parent_id_idx" ON "insights_blocks_article_closing_heading_lines" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_article_closing_order_idx" ON "insights_blocks_article_closing" USING btree ("_order");
  CREATE INDEX "insights_blocks_article_closing_parent_id_idx" ON "insights_blocks_article_closing" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_article_closing_path_idx" ON "insights_blocks_article_closing" USING btree ("_path");
  CREATE INDEX "insights_blocks_more_insights_order_idx" ON "insights_blocks_more_insights" USING btree ("_order");
  CREATE INDEX "insights_blocks_more_insights_parent_id_idx" ON "insights_blocks_more_insights" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_more_insights_path_idx" ON "insights_blocks_more_insights" USING btree ("_path");
  CREATE INDEX "insights_blocks_rich_text_order_idx" ON "insights_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "insights_blocks_rich_text_parent_id_idx" ON "insights_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "insights_blocks_rich_text_path_idx" ON "insights_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "insights_rels_order_idx" ON "insights_rels" USING btree ("order");
  CREATE INDEX "insights_rels_parent_idx" ON "insights_rels" USING btree ("parent_id");
  CREATE INDEX "insights_rels_path_idx" ON "insights_rels" USING btree ("path");
  CREATE INDEX "insights_rels_insights_id_idx" ON "insights_rels" USING btree ("insights_id");
  CREATE INDEX "_insights_v_blocks_article_hero_title_lines_order_idx" ON "_insights_v_blocks_article_hero_title_lines" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_article_hero_title_lines_parent_id_idx" ON "_insights_v_blocks_article_hero_title_lines" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_article_hero_figure_captions_order_idx" ON "_insights_v_blocks_article_hero_figure_captions" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_article_hero_figure_captions_parent_id_idx" ON "_insights_v_blocks_article_hero_figure_captions" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_article_hero_order_idx" ON "_insights_v_blocks_article_hero" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_article_hero_parent_id_idx" ON "_insights_v_blocks_article_hero" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_article_hero_path_idx" ON "_insights_v_blocks_article_hero" USING btree ("_path");
  CREATE INDEX "_insights_v_blocks_article_hero_figure_figure_image_idx" ON "_insights_v_blocks_article_hero" USING btree ("figure_image_id");
  CREATE INDEX "_insights_v_blocks_article_intro_order_idx" ON "_insights_v_blocks_article_intro" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_article_intro_parent_id_idx" ON "_insights_v_blocks_article_intro" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_article_intro_path_idx" ON "_insights_v_blocks_article_intro" USING btree ("_path");
  CREATE INDEX "_insights_v_blocks_article_section_heading_lines_order_idx" ON "_insights_v_blocks_article_section_heading_lines" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_article_section_heading_lines_parent_id_idx" ON "_insights_v_blocks_article_section_heading_lines" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_article_section_paragraphs_order_idx" ON "_insights_v_blocks_article_section_paragraphs" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_article_section_paragraphs_parent_id_idx" ON "_insights_v_blocks_article_section_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_article_section_stories_paragraphs_order_idx" ON "_insights_v_blocks_article_section_stories_paragraphs" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_article_section_stories_paragra_76155e7b_idx" ON "_insights_v_blocks_article_section_stories_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_article_section_stories_figure__22d88d5c_idx" ON "_insights_v_blocks_article_section_stories_figure_captions" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_article_section_stories_figure__b271e4cc_idx" ON "_insights_v_blocks_article_section_stories_figure_captions" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_article_section_stories_order_idx" ON "_insights_v_blocks_article_section_stories" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_article_section_stories_parent_id_idx" ON "_insights_v_blocks_article_section_stories" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_article_section_stories_figure_figure_idx" ON "_insights_v_blocks_article_section_stories" USING btree ("figure_image_id");
  CREATE INDEX "_insights_v_blocks_article_section_wide_figure_cap_778061f4_idx" ON "_insights_v_blocks_article_section_wide_figure_captions" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_article_section_wide_figure_cap_d5446fe4_idx" ON "_insights_v_blocks_article_section_wide_figure_captions" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_article_section_order_idx" ON "_insights_v_blocks_article_section" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_article_section_parent_id_idx" ON "_insights_v_blocks_article_section" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_article_section_path_idx" ON "_insights_v_blocks_article_section" USING btree ("_path");
  CREATE INDEX "_insights_v_blocks_article_section_wide_figure_wide_figu_idx" ON "_insights_v_blocks_article_section" USING btree ("wide_figure_image_id");
  CREATE INDEX "_insights_v_blocks_article_closing_heading_lines_order_idx" ON "_insights_v_blocks_article_closing_heading_lines" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_article_closing_heading_lines_parent_id_idx" ON "_insights_v_blocks_article_closing_heading_lines" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_article_closing_order_idx" ON "_insights_v_blocks_article_closing" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_article_closing_parent_id_idx" ON "_insights_v_blocks_article_closing" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_article_closing_path_idx" ON "_insights_v_blocks_article_closing" USING btree ("_path");
  CREATE INDEX "_insights_v_blocks_more_insights_order_idx" ON "_insights_v_blocks_more_insights" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_more_insights_parent_id_idx" ON "_insights_v_blocks_more_insights" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_more_insights_path_idx" ON "_insights_v_blocks_more_insights" USING btree ("_path");
  CREATE INDEX "_insights_v_blocks_rich_text_order_idx" ON "_insights_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_insights_v_blocks_rich_text_parent_id_idx" ON "_insights_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_insights_v_blocks_rich_text_path_idx" ON "_insights_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_insights_v_rels_order_idx" ON "_insights_v_rels" USING btree ("order");
  CREATE INDEX "_insights_v_rels_parent_idx" ON "_insights_v_rels" USING btree ("parent_id");
  CREATE INDEX "_insights_v_rels_path_idx" ON "_insights_v_rels" USING btree ("path");
  CREATE INDEX "_insights_v_rels_insights_id_idx" ON "_insights_v_rels" USING btree ("insights_id");
  ALTER TABLE "insights" DROP COLUMN "layout_page_id";
  ALTER TABLE "_insights_v" DROP COLUMN "version_layout_page_id";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "insights_blocks_article_hero_title_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_blocks_article_hero_figure_captions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_blocks_article_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_blocks_article_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_blocks_article_section_heading_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_blocks_article_section_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_blocks_article_section_stories_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_blocks_article_section_stories_figure_captions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_blocks_article_section_stories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_blocks_article_section_wide_figure_captions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_blocks_article_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_blocks_article_closing_heading_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_blocks_article_closing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_blocks_more_insights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_article_hero_title_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_article_hero_figure_captions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_article_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_article_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_article_section_heading_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_article_section_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_article_section_stories_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_article_section_stories_figure_captions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_article_section_stories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_article_section_wide_figure_captions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_article_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_article_closing_heading_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_article_closing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_more_insights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insights_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "insights_blocks_article_hero_title_lines" CASCADE;
  DROP TABLE "insights_blocks_article_hero_figure_captions" CASCADE;
  DROP TABLE "insights_blocks_article_hero" CASCADE;
  DROP TABLE "insights_blocks_article_intro" CASCADE;
  DROP TABLE "insights_blocks_article_section_heading_lines" CASCADE;
  DROP TABLE "insights_blocks_article_section_paragraphs" CASCADE;
  DROP TABLE "insights_blocks_article_section_stories_paragraphs" CASCADE;
  DROP TABLE "insights_blocks_article_section_stories_figure_captions" CASCADE;
  DROP TABLE "insights_blocks_article_section_stories" CASCADE;
  DROP TABLE "insights_blocks_article_section_wide_figure_captions" CASCADE;
  DROP TABLE "insights_blocks_article_section" CASCADE;
  DROP TABLE "insights_blocks_article_closing_heading_lines" CASCADE;
  DROP TABLE "insights_blocks_article_closing" CASCADE;
  DROP TABLE "insights_blocks_more_insights" CASCADE;
  DROP TABLE "insights_blocks_rich_text" CASCADE;
  DROP TABLE "insights_rels" CASCADE;
  DROP TABLE "_insights_v_blocks_article_hero_title_lines" CASCADE;
  DROP TABLE "_insights_v_blocks_article_hero_figure_captions" CASCADE;
  DROP TABLE "_insights_v_blocks_article_hero" CASCADE;
  DROP TABLE "_insights_v_blocks_article_intro" CASCADE;
  DROP TABLE "_insights_v_blocks_article_section_heading_lines" CASCADE;
  DROP TABLE "_insights_v_blocks_article_section_paragraphs" CASCADE;
  DROP TABLE "_insights_v_blocks_article_section_stories_paragraphs" CASCADE;
  DROP TABLE "_insights_v_blocks_article_section_stories_figure_captions" CASCADE;
  DROP TABLE "_insights_v_blocks_article_section_stories" CASCADE;
  DROP TABLE "_insights_v_blocks_article_section_wide_figure_captions" CASCADE;
  DROP TABLE "_insights_v_blocks_article_section" CASCADE;
  DROP TABLE "_insights_v_blocks_article_closing_heading_lines" CASCADE;
  DROP TABLE "_insights_v_blocks_article_closing" CASCADE;
  DROP TABLE "_insights_v_blocks_more_insights" CASCADE;
  DROP TABLE "_insights_v_blocks_rich_text" CASCADE;
  DROP TABLE "_insights_v_rels" CASCADE;
  ALTER TABLE "insights" ADD COLUMN "layout_page_id" integer;
  ALTER TABLE "_insights_v" ADD COLUMN "version_layout_page_id" integer;
  ALTER TABLE "insights" ADD CONSTRAINT "insights_layout_page_id_pages_id_fk" FOREIGN KEY ("layout_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_insights_v" ADD CONSTRAINT "_insights_v_version_layout_page_id_pages_id_fk" FOREIGN KEY ("version_layout_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "insights_layout_page_idx" ON "insights" USING btree ("layout_page_id");
  CREATE INDEX "_insights_v_version_version_layout_page_idx" ON "_insights_v" USING btree ("version_layout_page_id");
  DROP TYPE "public"."enum_insights_blocks_article_section_variant";
  DROP TYPE "public"."enum__insights_v_blocks_article_section_variant";`)
}
