import React from "react";
import { useTasks } from "../hooks/useTasks";
import { useForm, Controller } from "react-hook-form";
import { Select } from 'antd'; 


function TaskForm({ editTaskId = null, initialTitle = "", onFinish }) {
  const prio = {
    HIGH: "HIGH",
    LOW: "LOW",
    NORMAL: "NORMAL"
  };
  const prioarr = Object.entries(prio);

  const { addTask, editTask } = useTasks();

  const { register, handleSubmit, control, formState: { errors }, reset } = useForm({
    defaultValues: {
      title: initialTitle || "",
      priority: editTaskId ? "NORMAL" : "NORMAL"  
    }
  });


  React.useEffect(() => {
    if (editTaskId) {
      reset({ title: initialTitle, priority: "NORMAL" });  // Load edit data here
    }
  }, [editTaskId, initialTitle, reset]);

  const onSubmitform = (data) => {
    const trimmedTitle = data.title.trim();
    const trimmedPriority = data.priority;
    if (!trimmedTitle || !trimmedPriority) return;

    if (editTaskId) {
      editTask(editTaskId, trimmedTitle, trimmedPriority);
    } else {
      addTask(trimmedTitle, trimmedPriority);
    }
    if (onFinish) onFinish();
    reset();  
  };

  return (
    <form onSubmit={handleSubmit(onSubmitform)} className="task-form">
      <input
        {...register("title", { 
          required: "title nhi hai bhai", 
          maxLength: { value: 40, message: "Max 40 chars" }
        })}
        type="text"
        placeholder={editTaskId ? "Edit task..." : "Add new task..."}
      />
      
    
      <Controller
        name="priority"
        control={control}
        rules={{ required: "Priority select karo!" }}
        render={({ field, fieldState: { error } }) => (
          <div>
            <Select 
              {...field}  
              style={{ width: 150, marginBottom: 8 }}
              placeholder={editTaskId ? "Edit priority" : "Add priority"}
              size="middle"
              allowClear
              status={error ? "error" : ""}
            >
              <Option value="">Select Priority</Option>
              {prioarr.map(([value, label]) => (
                <Option key={value} value={value}>
                  {label}
                </Option>
              ))}
            </Select>
            {error && (
              <span style={{ color: "red", fontSize: 12, display: "block" }}>
                {error.message}
              </span>
            )}
          </div>
        )}
      />

      <button type="submit">{editTaskId ? "Update" : "Add"}</button>
      
      {errors.title && (
        <div style={{
          color: "red", 
          border: "2px solid red", 
          padding: "4px", 
          marginTop: "8px",
          display: "inline-block"
        }}>
          {errors.title.message}
        </div>
      )}
    </form>
  );
}

export default React.memo(TaskForm);
