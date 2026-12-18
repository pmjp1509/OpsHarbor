import { parseAsString, useQueryStates } from "nuqs";

const useTaskTableFilter = () => {
  return useQueryStates({
    // These filters accept comma-separated values for multi-select controls.
    status: parseAsString,
    priority: parseAsString,
    environment: parseAsString,
    workType: parseAsString,
    keyword: parseAsString,
    projectId: parseAsString,
    assigneeId: parseAsString,
  });
};

export default useTaskTableFilter;
