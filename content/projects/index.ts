import { hrms } from "./hrms";
import { ozrabas } from "./ozrabas";
import { rapidusShare } from "./rapidus-share";
import { uncleLau } from "./unclelau";
import { sparkLove } from "./spark-love";
import { sulaimania } from "./sulaimania";
import { gymsharkEcommerce } from "./gymshark-ecommerce";
import { aiMobileApp } from "./ai-mobile-app";
import { expenseManagement } from "./expense-management";
import { loginComponent } from "./login-component";
import { realTimeChat } from "./real-time-chat";
import { Project } from "@/types/project";

export const allProjects: Project[] = [
  hrms,
  ozrabas,
  rapidusShare,
  uncleLau,
  sparkLove,
  sulaimania,
  gymsharkEcommerce,
  aiMobileApp,
  expenseManagement,
  loginComponent,
  realTimeChat,
];

export function getProjectBySlug(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}
