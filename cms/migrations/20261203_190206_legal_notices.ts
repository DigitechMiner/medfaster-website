import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_investors" ADD COLUMN "legal_notice_show" boolean DEFAULT true;
  ALTER TABLE "page_investors" ADD COLUMN "legal_notice_heading" varchar DEFAULT 'Important Notice';
  ALTER TABLE "page_investors" ADD COLUMN "legal_notice_body" varchar DEFAULT 'The information on this page and in our pitch deck is provided for general information only. It is not an offer to sell, or a solicitation of an offer to buy, any securities of KeRaeva (MedFaster Health Tech Inc.), and it is not investment, legal or tax advice.

Any offering of securities will be made only to eligible investors under available exemptions from the prospectus requirements of applicable Canadian securities laws, and only through formal offering documents. Securities of a private company are subject to resale restrictions. Investing in an early-stage company is high risk, and you could lose all of your investment.

Some statements on this page and in our pitch deck, such as our plans, market estimates and the timing of funding rounds, are forward-looking. They are based on our current expectations and are subject to risks and uncertainties, so actual results may differ materially. We are under no obligation to update them.';
  ALTER TABLE "_page_investors_v" ADD COLUMN "version_legal_notice_show" boolean DEFAULT true;
  ALTER TABLE "_page_investors_v" ADD COLUMN "version_legal_notice_heading" varchar DEFAULT 'Important Notice';
  ALTER TABLE "_page_investors_v" ADD COLUMN "version_legal_notice_body" varchar DEFAULT 'The information on this page and in our pitch deck is provided for general information only. It is not an offer to sell, or a solicitation of an offer to buy, any securities of KeRaeva (MedFaster Health Tech Inc.), and it is not investment, legal or tax advice.

Any offering of securities will be made only to eligible investors under available exemptions from the prospectus requirements of applicable Canadian securities laws, and only through formal offering documents. Securities of a private company are subject to resale restrictions. Investing in an early-stage company is high risk, and you could lose all of your investment.

Some statements on this page and in our pitch deck, such as our plans, market estimates and the timing of funding rounds, are forward-looking. They are based on our current expectations and are subject to risks and uncertainties, so actual results may differ materially. We are under no obligation to update them.';
  ALTER TABLE "page_blog" ADD COLUMN "article_disclaimer" varchar DEFAULT 'This article is general information only. It is not legal, medical, financial or professional advice. For advice about your own situation, please speak to a qualified professional.';
  ALTER TABLE "_page_blog_v" ADD COLUMN "version_article_disclaimer" varchar DEFAULT 'This article is general information only. It is not legal, medical, financial or professional advice. For advice about your own situation, please speak to a qualified professional.';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "page_investors" DROP COLUMN "legal_notice_show";
  ALTER TABLE "page_investors" DROP COLUMN "legal_notice_heading";
  ALTER TABLE "page_investors" DROP COLUMN "legal_notice_body";
  ALTER TABLE "_page_investors_v" DROP COLUMN "version_legal_notice_show";
  ALTER TABLE "_page_investors_v" DROP COLUMN "version_legal_notice_heading";
  ALTER TABLE "_page_investors_v" DROP COLUMN "version_legal_notice_body";
  ALTER TABLE "page_blog" DROP COLUMN "article_disclaimer";
  ALTER TABLE "_page_blog_v" DROP COLUMN "version_article_disclaimer";`)
}
