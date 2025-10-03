
import { useForm} from "react-hook-form"

function App() {
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

    async function onSubmit(data) {
    // API Call simulation
    await new Promise ((resolve)=> setTimeout(resolve,2000))
    console.log("submitting the form", data)
  }
  
  return (
  <div className="bg-[#1a1a1a] text-white flex items-center justify-center min-h-screen">
      <form
         onSubmit={handleSubmit(onSubmit)}
         className="bg-gray-900 p-8 rounded-2xl shadow-lg flex flex-col gap-6 w-full max-w-md">
        
        <h2 className="text-2xl font-semibold text-center mb-2">Sign Up</h2>

        <div className="flex flex-col gap-2">
          <label className="text-sm">Name</label>
          <input
            {...register("name",
             {required : true,
              minLength:{value:3, message:"minimum length should be 3"},
              maxLength:{value:10, message:"maximum length should be 10"} })}
            type="text"
            placeholder="Enter your name"
            className="p-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.name && <p>{errors.name.message}</p> }
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm">Email</label>
          <input
            {...register("emailid")}
            type="email"
            placeholder="Enter your email"
            className="p-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm">Age</label>
          <input
            {...register("age",
              {required:true,
               min:{value:18, message:"age should be more than 18"},
               max:{value: 99, message: "age should be less than 100"}
              }
            )}
            type="number"
            placeholder="Enter your age"
            className="p-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.age && <p>{errors.age.message}</p> }
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm">Password</label>
          <input
            {...register("password")}
            type="password"
            placeholder="Enter your password"
            className="p-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <input
          type="submit"
          disabled = {isSubmitting}
          value = {isSubmitting ? "submitting" : "submit"}
          className="mt-4 bg-blue-600 hover:bg-blue-700 transition p-2 rounded-md font-medium"
        />
          
        
    </form>

</div>
    
  )
}

export default App
