import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AppButton } from "../../../components/ui/AppButton";
import { AppInput } from "../../../components/ui/AppInput";
import { AppText } from "../../../components/ui/AppText";
import { AppTextarea } from "../../../components/ui/AppTextarea";
import {
  QuestionSchema,
  type Question,
  type QuestionAttribute,
} from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { createQuestion, updateQuestion } from "../api";
import { Select } from "antd";
import { defaultOptions, levels } from "../../../constants";
import { getCategories } from "../../Category/api";

const QuestionForm = ({
  close,
  selectedItem,
}: {
  close: () => void;
  selectedItem?: QuestionAttribute | null;
}) => {
  const [options, setOptions] = useState(defaultOptions);
  const [correctAnswer, setCorrectAnswer] = useState<number>(0);
  const { register, handleSubmit, reset, control } = useForm<Question>({
    resolver: zodResolver(QuestionSchema),
  });
  const queryClient = useQueryClient();
  const addOption = () => {
    const newId = options.length + 1;
    setOptions([...options, { id: newId, text: "" }]);
  };
  const removeOption = () => {
    if (options.length > 1) {
      const newOptions = options.slice(0, -1);
      setOptions(newOptions);
      if (!newOptions.find((opt) => opt.id === correctAnswer)) {
        setCorrectAnswer(0);
      }
    }
  };

  const handleOptionChange = (id: number, value: string) => {
    setOptions((prev) =>
      prev.map((opt) => (opt.id === id ? { ...opt, text: value } : opt))
    );
  };
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Question }) =>
      updateQuestion(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
      close();
      reset();
      setOptions(defaultOptions);
    },
  });
  const mutation = useMutation({
    mutationFn: createQuestion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
      close();
      reset();
      setOptions(defaultOptions);
    },
  });
  const { data: category } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
  const onSubmit = (data: Question) => {
    if (correctAnswer === 0) {
      alert("Iltimos, to‘g‘ri javobni tanlang");
      return;
    }
    const payload = {
      ...data,
      options: options.map((opt) => ({
        id: opt.id,
        text: opt.text,
      })),
      correctAnswer: correctAnswer.toString(),
    };
    if (selectedItem) {
      updateMutation.mutate({ id: selectedItem.id, data: payload });
    } else {
      mutation.mutate(payload);
    }
  };

  useEffect(() => {
    const category = selectedItem?.category?.data?.id;
    if (selectedItem) {
      reset({
        ...selectedItem,
        category: category,
      });
      setOptions(selectedItem.options || defaultOptions);
      setCorrectAnswer(Number(selectedItem.correctAnswer) || 0);
    } else {
      reset();
      setOptions(defaultOptions);
      setCorrectAnswer(0);
    }
  }, [selectedItem, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="px-2 flex flex-col gap-3"
    >
      <AppTextarea
        className="h-40"
        label="Savol"
        {...register("question_text")}
        placeholder="Savolni kiriting"
      />
      <div className="flex flex-col gap-2 w-full rounded-md p-4 border border-gray-200 dark:border-gray-800">
        <AppText>Variantlar</AppText>
        {options.map((option) => (
          <div key={option.id} className="flex items-center gap-3 w-full">
            <input
              type="radio"
              checked={correctAnswer === option.id}
              onChange={() => setCorrectAnswer(option.id)}
              className="w-5 h-5 text-blue-600"
            />
            <div className="flex-1">
              <AppInput
                placeholder={`Variant ${option.id}`}
                value={option.text}
                onChange={(e) => handleOptionChange(option.id, e.target.value)}
              />
            </div>
          </div>
        ))}
        <div className="flex gap-3">
          <AppButton onClick={addOption} className="bg-blue-400">
            +
          </AppButton>
          <AppButton onClick={removeOption} className="bg-red-500">
            -
          </AppButton>
        </div>
      </div>
      <AppInput
        label="Point"
        type="number"
        {...register("point")}
        placeholder="Ball"
      />
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Bo‘lim
        </label>
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <Select
              placeholder="Bo`limni tanlang"
              value={field.value}
              onChange={field.onChange}
              options={category?.data.map((item) => ({
                value: item.id,
                label: item.title,
              }))}
            />
          )}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Daraja
        </label>
        <Controller
          name="level"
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
      <div className="w-full flex justify-end">
        <AppButton variant="submit" type="submit">
          Savolni saqlash
        </AppButton>
      </div>
    </form>
  );
};

export default QuestionForm;
