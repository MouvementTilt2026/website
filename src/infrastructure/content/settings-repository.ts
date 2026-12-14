import bannerFile from '../../content/settings/banner.json';
import blogPageFile from '../../content/settings/blog-page.json';
import footerFile from '../../content/settings/footer.json';
import membersPageFile from '../../content/settings/members-page.json';
import navigationFile from '../../content/settings/navigation.json';
import postPageFile from '../../content/settings/post-page.json';
import siteFile from '../../content/settings/site.json';
import type { Banner } from '../../domain/navigation/button';
import type { FooterContent, MenuEntry } from '../../domain/navigation/navigation';
import type { SiteSettings } from '../../domain/settings/site-settings';
import * as schema from './schemas/settings';

const site: SiteSettings = schema.site.parse(siteFile);
const menu: MenuEntry[] = schema.navigation.parse(navigationFile).entries;
const footer: FooterContent = schema.footer.parse(footerFile);
const banner: Banner = schema.banner.parse(bannerFile);
schema.membersPage.parse(membersPageFile);
schema.blogPage.parse(blogPageFile);
schema.postPage.parse(postPageFile);

export const getSiteSettings = () => site;

export const getMenu = () => menu;

export const getFooter = () => footer;

export const getBanner = () => banner;
