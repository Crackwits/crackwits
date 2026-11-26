import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "brief_form" ADD COLUMN "sending_message" varchar DEFAULT 'Sending your brief…';
  ALTER TABLE "brief_form" ADD COLUMN "thank_you_title" varchar DEFAULT 'Thank you.';
  ALTER TABLE "brief_form" ADD COLUMN "error_title" varchar DEFAULT 'Something went wrong.';
  ALTER TABLE "brief_form" ADD COLUMN "send_another_label" varchar DEFAULT 'Send another brief';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "brief_form" DROP COLUMN "sending_message";
  ALTER TABLE "brief_form" DROP COLUMN "thank_you_title";
  ALTER TABLE "brief_form" DROP COLUMN "error_title";
  ALTER TABLE "brief_form" DROP COLUMN "send_another_label";`)
}
