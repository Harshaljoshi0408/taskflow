
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Please enter a task")
    .max(100, "Task must be 100 characters or less"),
});

type TaskFormData = z.infer<typeof taskSchema>;

type AddTaskFormProps = {
  onAdd: (title: string) => void;
};

export default function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: "" },
  });

  function onSubmit(data: TaskFormData) {
    onAdd(data.title);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="task-title">New task</label>

      <input
        id="task-title"
        type="text"
        placeholder="What needs to be done?"
        maxLength={100}
        {...register("title")}
      />

      {errors.title && (
        <p role="alert">{errors.title.message}</p>
      )}

      <button type="submit" disabled={isSubmitting}>
        Add Task
      </button>
    </form>
  );
}
