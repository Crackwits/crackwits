import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "form_submissions" ADD COLUMN "attribution_page_url" varchar;
  ALTER TABLE "form_submissions" ADD COLUMN "attribution_referrer" varchar;
  ALTER TABLE "form_submissions" ADD COLUMN "attribution_utm_source" varchar;
  ALTER TABLE "form_submissions" ADD COLUMN "attribution_utm_medium" varchar;
  ALTER TABLE "form_submissions" ADD COLUMN "attribution_utm_campaign" varchar;
  ALTER TABLE "form_submissions" ADD COLUMN "attribution_utm_term" varchar;
  ALTER TABLE "form_submissions" ADD COLUMN "attribution_utm_content" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "form_submissions" DROP COLUMN "attribution_page_url";
  ALTER TABLE "form_submissions" DROP COLUMN "attribution_referrer";
  ALTER TABLE "form_submissions" DROP COLUMN "attribution_utm_source";
  ALTER TABLE "form_submissions" DROP COLUMN "attribution_utm_medium";
  ALTER TABLE "form_submissions" DROP COLUMN "attribution_utm_campaign";
  ALTER TABLE "form_submissions" DROP COLUMN "attribution_utm_term";
  ALTER TABLE "form_submissions" DROP COLUMN "attribution_utm_content";`)
}
