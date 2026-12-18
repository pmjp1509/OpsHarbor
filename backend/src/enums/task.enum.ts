export const TaskStatusEnum = {
  BACKLOG: "BACKLOG",
  TODO: "TODO",
  IN_PROGRESS: "IN_PROGRESS",
  IN_REVIEW: "IN_REVIEW",
  DONE: "DONE",
} as const;

export const TaskPriorityEnum = {
  LOW: "LOW",
  MEDIUM: "MEDIUM",
  HIGH: "HIGH",
  CRITICAL: "CRITICAL",
} as const;

export const TaskEnvironmentEnum = {
  DEVELOPMENT: "DEVELOPMENT",
  STAGING: "STAGING",
  PRODUCTION: "PRODUCTION",
} as const;

export const TaskWorkTypeEnum = {
  INCIDENT: "INCIDENT",
  DEPLOYMENT: "DEPLOYMENT",
  MAINTENANCE: "MAINTENANCE",
  CHANGE: "CHANGE",
} as const;

export type TaskStatusEnumType = keyof typeof TaskStatusEnum;
export type TaskPriorityEnumType = keyof typeof TaskPriorityEnum;
export type TaskEnvironmentEnumType = keyof typeof TaskEnvironmentEnum;
export type TaskWorkTypeEnumType = keyof typeof TaskWorkTypeEnum;
