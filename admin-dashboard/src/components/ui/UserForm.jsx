import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  name: z.string().min(2, "Min 2 characters"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
});

export default function UserForm({ defaultValues, onSubmit, loading }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: defaultValues || {},
  });

  const inputClass =
    "w-full px-4 py-3 text-sm rounded-lg border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 shadow-sm hover:shadow-md placeholder-gray-400";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="text-sm font-bold text-gray-700 mb-2 block">
          Name
        </label>
        <input
          {...register("name")}
          placeholder="John Doe"
          className={inputClass}
        />
        {errors.name && (
          <p className="text-xs text-red-500 mt-1.5 font-medium">
            {errors.name.message}
          </p>
        )}
      </div>
      <div>
        <label className="text-sm font-bold text-gray-700 mb-2 block">
          Email
        </label>
        <input
          {...register("email")}
          placeholder="john@example.com"
          className={inputClass}
        />
        {errors.email && (
          <p className="text-xs text-red-500 mt-1.5 font-medium">
            {errors.email.message}
          </p>
        )}
      </div>
      <div>
        <label className="text-sm font-bold text-gray-700 mb-2 block">
          Phone
        </label>
        <input
          {...register("phone")}
          placeholder="+91 99999 99999"
          className={inputClass}
        />
      </div>
      <div className="flex gap-3 justify-end pt-3">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 text-sm font-bold rounded-lg bg-gradient-to-r from-indigo-500 to-indigo-600 text-white hover:from-indigo-600 hover:to-indigo-700 transition-all duration-200 disabled:opacity-60 shadow-md hover:shadow-lg disabled:shadow-sm"
        >
          {loading ? "Saving..." : "Save User"}
        </button>
      </div>
    </form>
  );
}
