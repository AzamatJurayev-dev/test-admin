import { Controller, useForm } from "react-hook-form";
import { AppInput } from "../../../components/ui/AppInput";
import { AppTextarea } from "../../../components/ui/AppTextarea";
import { DatePicker, Select, TimePicker } from "antd";
import dayjs from "dayjs";
import { levels } from "../../../constants";
import { useEffect, useState } from "react";
import { testSchema, type TestType } from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createTest, updateTest } from "../api";
import type { Test } from "../../Tests/types";
import { AppButton } from "../../../components/ui/AppButton";
// import QuestionsList from "./QuestionsList";

const TestForm = ({
  selectedItem,
  onClose,
}: {
  selectedItem?: Test | null;
  onClose?: () => void;
}) => {
  const [pin, setPin] = useState(generatePin());
  // const [check, setCheck] = useState<number[]>([]);
  const queryClient = useQueryClient();
  function generatePin() {
    if (selectedItem) {
      return selectedItem?.code;
    } else {
      return Math.floor(100000 + Math.random() * 900000).toString();
    }
  }
  const regeneratePin = () => {
    setPin(generatePin());
  };
  const { register, handleSubmit, control, reset } = useForm<TestType>({
    resolver: zodResolver(testSchema),
  });
  const mutation = useMutation({
    mutationFn: createTest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tests"] });
      reset();
    },
  });
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: TestType }) =>
      updateTest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tests"] });
      onClose?.();
      reset();
    },
  });
  useEffect(() => {
    if (selectedItem) {
      reset({
        ...selectedItem,
      });
    } else {
      reset();
    }
  }, [reset, selectedItem]);
  const onSubmit = (data: TestType) => {
    if (selectedItem) {
      updateMutation.mutate({ id: selectedItem.id, data: data });
    } else {
      mutation.mutate({
        ...data,
        code: pin,
        // questions: check,
      });
    }
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full bg-white dark:bg-gray-800  flex flex-col gap-5"
    >
      {/* Title & Pin Code */}
      <div className="w-full grid grid-cols-2 gap-4">
        <AppInput label="Title" {...register("title")} />
        <AppInput
          type="number"
          disabled
          value={pin}
          label="Pin Code"
          {...register("code")}
          suffix={
            <button onClick={regeneratePin} type="button" className="">
              🔄
            </button>
          }
        />
      </div>

      {/* Description */}
      <AppTextarea
        label="Description"
        className="h-40"
        {...register("description")}
      />

      {/* Duration & Start-End Time */}
      <div className="w-full grid grid-cols-3 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Daraja
          </label>
          <Controller
            name="difficulty"
            control={control}
            render={({ field }) => (
              <Select
                placeholder="Darajani tanlang"
                value={field.value}
                onChange={field.onChange}
                options={levels}
              />
            )}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Test davomiyligi
          </label>
          <Controller
            name="duration"
            control={control}
            render={({ field }) => (
              <TimePicker
                format="HH:mm"
                value={field.value ? dayjs(field.value, "HH:mm") : null}
                onChange={(time) =>
                  field.onChange(time ? time.format("HH:mm") : "")
                }
              />
            )}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Test sanasi
          </label>
          <Controller
            name="testDate"
            control={control}
            render={({ field }) => (
              <DatePicker
                value={field.value ? dayjs(field.value) : null}
                onChange={(date) =>
                  field.onChange(date ? date.toISOString() : "")
                }
              />
            )}
          />
        </div>
      </div>
      {/* <QuestionsList check={check} setCheck={setCheck} /> */}
      <div className="flex justify-end">
        <AppButton type="submit">
          {selectedItem ? "Update Test" : "Create Test"}
        </AppButton>
      </div>
    </form>
  );
};

export default TestForm;
