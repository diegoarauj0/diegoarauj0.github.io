export type ProjectCategoryType = "todos" | "web" | "backend" | "ferramentas";

export interface InterfaceProfileInfo {
  HANDLE: string;
  DISPLAY_NAME: string;
  DISPLAY_NICKNAME: string;
  STATUS_LABEL: string;
  LOCATION: string;
  BIO: string;
}

export interface InterfaceSkillCategory {
  ID: string;
  CODE: string;
  TITLE: string;
  ITEMS: string[];
}

export interface InterfaceSocialLink {
  ID: string;
  PLATFORM: string;
  HANDLE: string;
  DESCRIPTION: string;
  URL: string;
  GLYPH: string;
}

export interface InterfaceProjectItem {
  ID: string;
  CODE: string;
  TITLE: string;
  DESCRIPTION: string;
  CATEGORY: Exclude<ProjectCategoryType, "todos">;
  YEAR?: string;
  IS_PLACEHOLDER: boolean;
  TECHNOLOGIES: string[];
  LIVE_URL?: string;
  REPOSITORY_URL: string;
}
