import * as migration_20261118_075042_initial from './20261118_075042_initial';
import * as migration_20261118_181339_page_builder_header_footer from './20261118_181339_page_builder_header_footer';
import * as migration_20261118_191558_editable_pages from './20261118_191558_editable_pages';
import * as migration_20261118_194355_blob_storage_fields from './20261118_194355_blob_storage_fields';
import * as migration_20261119_153932_branding_images from './20261119_153932_branding_images';
import * as migration_20261119_171640_form_placeholders from './20261119_171640_form_placeholders';
import * as migration_20261119_214417_form_labels_messages from './20261119_214417_form_labels_messages';
import * as migration_20261119_215418_analytics_tracking from './20261119_215418_analytics_tracking';
import * as migration_20261120_024912_tracking_settings from './20261120_024912_tracking_settings';
import * as migration_20261120_103958_page_drafts from './20261120_103958_page_drafts';
import * as migration_20261201_071417_investors_page from './20261201_071417_investors_page';
import * as migration_20261201_074535_page_addresses from './20261201_074535_page_addresses';
import * as migration_20261201_075028_announcement_bar from './20261201_075028_announcement_bar';
import * as migration_20261201_080500_launch_blog_posts from './20261201_080500_launch_blog_posts';
import * as migration_20261201_083024_blog_article_text from './20261201_083024_blog_article_text';
import * as migration_20261201_093000_footer_investors_link from './20261201_093000_footer_investors_link';
import * as migration_20261201_133159_investor_rounds from './20261201_133159_investor_rounds';
import * as migration_20261201_140409_announcement_dot from './20261201_140409_announcement_dot';
import * as migration_20261201_140718_series_a_popup from './20261201_140718_series_a_popup';
import * as migration_20261201_203018_blog_article_layout from './20261201_203018_blog_article_layout';
import * as migration_20261202_025153_blog_list_labels from './20261202_025153_blog_list_labels';
import * as migration_20261202_025750_remove_blog_latest from './20261202_025750_remove_blog_latest';
import * as migration_20261202_044734_blog_header from './20261202_044734_blog_header';
import * as migration_20261202_090000_scheduled_blog_series from './20261202_090000_scheduled_blog_series';
import * as migration_20261202_162652_page_headers from './20261202_162652_page_headers';
import * as migration_20261203_155314_candidate_web_link from './20261203_155314_candidate_web_link';
import * as migration_20261203_180712_announcement_show_on_pages from './20261203_180712_announcement_show_on_pages';
import * as migration_20261203_190206_legal_notices from './20261203_190206_legal_notices';
import * as migration_20261203_194856_review_fixes from './20261203_194856_review_fixes';
import * as migration_20261203_195500_review_content_fixes from './20261203_195500_review_content_fixes';
import * as migration_20261203_201939_review_follow_up from './20261203_201939_review_follow_up';
import * as migration_20261203_202500_review_follow_up_content from './20261203_202500_review_follow_up_content';
import * as migration_20261203_202638_founding_date from './20261203_202638_founding_date';
import * as migration_20261203_202700_founding_date_content from './20261203_202700_founding_date_content';
import * as migration_20261203_203000_blog_fixes from './20261203_203000_blog_fixes';
import * as migration_20261203_210032_app_screenshots from './20261203_210032_app_screenshots';
import * as migration_20261203_210100_app_screenshots_content from './20261203_210100_app_screenshots_content';
import * as migration_20261209_120000_ios_launch_content from './20261209_120000_ios_launch_content';
import * as migration_20261209_121000_blog_cover_screenshot from './20261209_121000_blog_cover_screenshot';
import * as migration_20261209_122000_ios_launch_post from './20261209_122000_ios_launch_post';
import * as migration_20261209_123000_ios_smart_features from './20261209_123000_ios_smart_features';
import * as migration_20261209_124000_about_purpose from './20261209_124000_about_purpose';
import * as migration_20261209_125000_director_bios from './20261209_125000_director_bios';
import * as migration_20261209_130000_rutvij_photo from './20261209_130000_rutvij_photo';
import * as migration_20261209_140000_rutvij_photo_crop from './20261209_140000_rutvij_photo_crop';
import * as migration_20261209_150000_recruiter_screenshots from './20261209_150000_recruiter_screenshots';
import * as migration_20261209_160000_seo_descriptions from './20261209_160000_seo_descriptions';
import * as migration_20261209_170000_investors_title from './20261209_170000_investors_title';
import * as migration_20261210_092515_button_settings from './20261210_092515_button_settings';
import * as migration_20261212_090000_funding_update from './20261212_090000_funding_update';

export const migrations = [
  {
    up: migration_20261118_075042_initial.up,
    down: migration_20261118_075042_initial.down,
    name: '20261118_075042_initial',
  },
  {
    up: migration_20261118_181339_page_builder_header_footer.up,
    down: migration_20261118_181339_page_builder_header_footer.down,
    name: '20261118_181339_page_builder_header_footer',
  },
  {
    up: migration_20261118_191558_editable_pages.up,
    down: migration_20261118_191558_editable_pages.down,
    name: '20261118_191558_editable_pages',
  },
  {
    up: migration_20261118_194355_blob_storage_fields.up,
    down: migration_20261118_194355_blob_storage_fields.down,
    name: '20261118_194355_blob_storage_fields',
  },
  {
    up: migration_20261119_153932_branding_images.up,
    down: migration_20261119_153932_branding_images.down,
    name: '20261119_153932_branding_images',
  },
  {
    up: migration_20261119_171640_form_placeholders.up,
    down: migration_20261119_171640_form_placeholders.down,
    name: '20261119_171640_form_placeholders',
  },
  {
    up: migration_20261119_214417_form_labels_messages.up,
    down: migration_20261119_214417_form_labels_messages.down,
    name: '20261119_214417_form_labels_messages',
  },
  {
    up: migration_20261119_215418_analytics_tracking.up,
    down: migration_20261119_215418_analytics_tracking.down,
    name: '20261119_215418_analytics_tracking',
  },
  {
    up: migration_20261120_024912_tracking_settings.up,
    down: migration_20261120_024912_tracking_settings.down,
    name: '20261120_024912_tracking_settings',
  },
  {
    up: migration_20261120_103958_page_drafts.up,
    down: migration_20261120_103958_page_drafts.down,
    name: '20261120_103958_page_drafts',
  },
  {
    up: migration_20261201_071417_investors_page.up,
    down: migration_20261201_071417_investors_page.down,
    name: '20261201_071417_investors_page',
  },
  {
    up: migration_20261201_074535_page_addresses.up,
    down: migration_20261201_074535_page_addresses.down,
    name: '20261201_074535_page_addresses',
  },
  {
    up: migration_20261201_075028_announcement_bar.up,
    down: migration_20261201_075028_announcement_bar.down,
    name: '20261201_075028_announcement_bar',
  },
  {
    up: migration_20261201_080500_launch_blog_posts.up,
    down: migration_20261201_080500_launch_blog_posts.down,
    name: '20261201_080500_launch_blog_posts',
  },
  {
    up: migration_20261201_083024_blog_article_text.up,
    down: migration_20261201_083024_blog_article_text.down,
    name: '20261201_083024_blog_article_text',
  },
  {
    up: migration_20261201_093000_footer_investors_link.up,
    down: migration_20261201_093000_footer_investors_link.down,
    name: '20261201_093000_footer_investors_link',
  },
  {
    up: migration_20261201_133159_investor_rounds.up,
    down: migration_20261201_133159_investor_rounds.down,
    name: '20261201_133159_investor_rounds',
  },
  {
    up: migration_20261201_140409_announcement_dot.up,
    down: migration_20261201_140409_announcement_dot.down,
    name: '20261201_140409_announcement_dot',
  },
  {
    up: migration_20261201_140718_series_a_popup.up,
    down: migration_20261201_140718_series_a_popup.down,
    name: '20261201_140718_series_a_popup',
  },
  {
    up: migration_20261201_203018_blog_article_layout.up,
    down: migration_20261201_203018_blog_article_layout.down,
    name: '20261201_203018_blog_article_layout',
  },
  {
    up: migration_20261202_025153_blog_list_labels.up,
    down: migration_20261202_025153_blog_list_labels.down,
    name: '20261202_025153_blog_list_labels',
  },
  {
    up: migration_20261202_025750_remove_blog_latest.up,
    down: migration_20261202_025750_remove_blog_latest.down,
    name: '20261202_025750_remove_blog_latest',
  },
  {
    up: migration_20261202_044734_blog_header.up,
    down: migration_20261202_044734_blog_header.down,
    name: '20261202_044734_blog_header',
  },
  {
    up: migration_20261202_090000_scheduled_blog_series.up,
    down: migration_20261202_090000_scheduled_blog_series.down,
    name: '20261202_090000_scheduled_blog_series',
  },
  {
    up: migration_20261202_162652_page_headers.up,
    down: migration_20261202_162652_page_headers.down,
    name: '20261202_162652_page_headers',
  },
  {
    up: migration_20261203_155314_candidate_web_link.up,
    down: migration_20261203_155314_candidate_web_link.down,
    name: '20261203_155314_candidate_web_link',
  },
  {
    up: migration_20261203_180712_announcement_show_on_pages.up,
    down: migration_20261203_180712_announcement_show_on_pages.down,
    name: '20261203_180712_announcement_show_on_pages',
  },
  {
    up: migration_20261203_190206_legal_notices.up,
    down: migration_20261203_190206_legal_notices.down,
    name: '20261203_190206_legal_notices',
  },
  {
    up: migration_20261203_194856_review_fixes.up,
    down: migration_20261203_194856_review_fixes.down,
    name: '20261203_194856_review_fixes',
  },
  {
    up: migration_20261203_195500_review_content_fixes.up,
    down: migration_20261203_195500_review_content_fixes.down,
    name: '20261203_195500_review_content_fixes',
  },
  {
    up: migration_20261203_201939_review_follow_up.up,
    down: migration_20261203_201939_review_follow_up.down,
    name: '20261203_201939_review_follow_up',
  },
  {
    up: migration_20261203_202500_review_follow_up_content.up,
    down: migration_20261203_202500_review_follow_up_content.down,
    name: '20261203_202500_review_follow_up_content',
  },
  {
    up: migration_20261203_202638_founding_date.up,
    down: migration_20261203_202638_founding_date.down,
    name: '20261203_202638_founding_date',
  },
  {
    up: migration_20261203_202700_founding_date_content.up,
    down: migration_20261203_202700_founding_date_content.down,
    name: '20261203_202700_founding_date_content',
  },
  {
    up: migration_20261203_203000_blog_fixes.up,
    down: migration_20261203_203000_blog_fixes.down,
    name: '20261203_203000_blog_fixes',
  },
  {
    up: migration_20261203_210032_app_screenshots.up,
    down: migration_20261203_210032_app_screenshots.down,
    name: '20261203_210032_app_screenshots',
  },
  {
    up: migration_20261203_210100_app_screenshots_content.up,
    down: migration_20261203_210100_app_screenshots_content.down,
    name: '20261203_210100_app_screenshots_content',
  },
  {
    up: migration_20261209_120000_ios_launch_content.up,
    down: migration_20261209_120000_ios_launch_content.down,
    name: '20261209_120000_ios_launch_content',
  },
  {
    up: migration_20261209_121000_blog_cover_screenshot.up,
    down: migration_20261209_121000_blog_cover_screenshot.down,
    name: '20261209_121000_blog_cover_screenshot',
  },
  {
    up: migration_20261209_122000_ios_launch_post.up,
    down: migration_20261209_122000_ios_launch_post.down,
    name: '20261209_122000_ios_launch_post',
  },
  {
    up: migration_20261209_123000_ios_smart_features.up,
    down: migration_20261209_123000_ios_smart_features.down,
    name: '20261209_123000_ios_smart_features',
  },
  {
    up: migration_20261209_124000_about_purpose.up,
    down: migration_20261209_124000_about_purpose.down,
    name: '20261209_124000_about_purpose',
  },
  {
    up: migration_20261209_125000_director_bios.up,
    down: migration_20261209_125000_director_bios.down,
    name: '20261209_125000_director_bios',
  },
  {
    up: migration_20261209_130000_rutvij_photo.up,
    down: migration_20261209_130000_rutvij_photo.down,
    name: '20261209_130000_rutvij_photo',
  },
  {
    up: migration_20261209_140000_rutvij_photo_crop.up,
    down: migration_20261209_140000_rutvij_photo_crop.down,
    name: '20261209_140000_rutvij_photo_crop',
  },
  {
    up: migration_20261209_150000_recruiter_screenshots.up,
    down: migration_20261209_150000_recruiter_screenshots.down,
    name: '20261209_150000_recruiter_screenshots',
  },
  {
    up: migration_20261209_160000_seo_descriptions.up,
    down: migration_20261209_160000_seo_descriptions.down,
    name: '20261209_160000_seo_descriptions',
  },
  {
    up: migration_20261209_170000_investors_title.up,
    down: migration_20261209_170000_investors_title.down,
    name: '20261209_170000_investors_title',
  },
  {
    up: migration_20261210_092515_button_settings.up,
    down: migration_20261210_092515_button_settings.down,
    name: '20261210_092515_button_settings'
  },
  {
    up: migration_20261212_090000_funding_update.up,
    down: migration_20261212_090000_funding_update.down,
    name: '20261212_090000_funding_update',
  },
];
