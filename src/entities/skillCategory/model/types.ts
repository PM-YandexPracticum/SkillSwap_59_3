export interface SkillSubcategory {
  id: string;
  name: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  subcategories: SkillSubcategory[];
}
