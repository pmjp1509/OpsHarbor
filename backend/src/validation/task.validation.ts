import { z } from "zod";
import {
  TaskEnvironmentEnum,
  TaskPriorityEnum,
  TaskStatusEnum,
  TaskWorkTypeEnum,
} from "../enums/task.enum";

export const titleSchema = z.string().trim().min(1).max(255);
export const descriptionSchema = z.string().trim().optional();

export const assignedToSchema = z.string().trim().min(1).nullable().optional();

export const prioritySchema = z.enum(
  Object.values(TaskPriorityEnum) as [string, ...string[]]
);

export const statusSchema = z.enum(
  Object.values(TaskStatusEnum) as [string, ...string[]]
);

export const environmentSchema = z.enum(
  Object.values(TaskEnvironmentEnum) as [string, ...string[]]
).default(TaskEnvironmentEnum.DEVELOPMENT);

export const workTypeSchema = z.enum(
  Object.values(TaskWorkTypeEnum) as [string, ...string[]]
).default(TaskWorkTypeEnum.INCIDENT);

export const dueDateSchema = z
  .string()
  .trim()
  .optional()
  .refine(
    (val) => {
      return !val || !isNaN(Date.parse(val));
    },
    {
      message: "Invalid date format. Please provide a valid date string.",
    }
  );

export const taskIdSchema = z.string().trim().min(1);

export const createTaskSchema = z.object({
  title: titleSchema,
  description: descriptionSchema,
  priority: prioritySchema,
  status: statusSchema,
  environment: environmentSchema,
  workType: workTypeSchema,
  assignedTo: assignedToSchema,
  dueDate: dueDateSchema,
});

export const updateTaskSchema = z.object({
  title: titleSchema,
  description: descriptionSchema,
  priority: prioritySchema,
  status: statusSchema,
  environment: environmentSchema,
  workType: workTypeSchema,
  assignedTo: assignedToSchema,
  dueDate: dueDateSchema,
});
