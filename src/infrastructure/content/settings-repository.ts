import accessibilityFile from '../../content/settings/accessibility.json';
import atlasApproachFile from '../../content/settings/atlas-approach.json';
import bannerFile from '../../content/settings/banner.json';
import blogPageFile from '../../content/settings/blog-page.json';
import footerFile from '../../content/settings/footer.json';
import membersPageFile from '../../content/settings/members-page.json';
import navigationFile from '../../content/settings/navigation.json';
import postPageFile from '../../content/settings/post-page.json';
import resourcesPageFile from '../../content/settings/resources-page.json';
import siteFile from '../../content/settings/site.json';
import type { CallToActionContent } from '../../domain/blocks/call-to-action';
import type { Banner } from '../../domain/navigation/button';
import type { FooterContent, MenuEntry } from '../../domain/navigation/navigation';
import type {
  BlogPage,
  MembersPage,
  ResourcesPage,
  TextPage,
} from '../../domain/settings/listing-pages';
import type { SiteSettings } from '../../domain/settings/site-settings';
import * as schema from './schemas/settings';

const site: SiteSettings = schema.site.parse(siteFile);
const menu: MenuEntry[] = schema.navigation.parse(navigationFile).entries;
const footer: FooterContent = schema.footer.parse(footerFile);
const banner: Banner = schema.banner.parse(bannerFile);
const membersPage: MembersPage = schema.membersPage.parse(membersPageFile);
const blogPage: BlogPage = schema.blogPage.parse(blogPageFile);
const atlasStory = schema.atlasApproach.parse(atlasApproachFile).story;
const accessibility: TextPage = schema.accessibility.parse(accessibilityFile);
const postPage = schema.postPage.parse(postPageFile);
const resourcesPage: ResourcesPage = schema.resourcesPage.parse(resourcesPageFile);

export const getSiteSettings = () => site;

export const getMenu = () => menu;

export const getFooter = () => footer;

export const getBanner = () => banner;

export const getMembersPage = () => membersPage;

export const getBlogPage = () => blogPage;

export const getPostCallToAction = (): CallToActionContent => postPage.callToAction;

export const getResourcesPage = () => resourcesPage;

export const getAccessibilityStatement = () => accessibility;

export const getAtlasStory = () => atlasStory;
