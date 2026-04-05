import{button} from "@/components/ui/button"
import{Input} from "@/components/ui/input"
import{checkbox} from "@/components/ui/checkbox"

export default function LoginPage() {
return (
    <div className="flex min-h-screen">
        {/* Left side with branding */}
        <div className="w-1/2 bg -gray-900 text-white flex flex-col justify-center items-center p-10">
        <h1 className="text-4xl font-bold mb-4">TuTox&trade</h1>
        <p className="italic text-center max-w-md"> "Education is not just about going to school and getting a degree. 
          It's about widening your knowledge and absorbing the truth about life."</p>
          <span className="mt-4">- Shakuntala Devi</span>
        </div>
        {/* Right side with login form */}
        <div className="w-1/2 flex flex-col justify-center items-center p-10">
        <h2 className="text-2xl font-semibold mb-6">Sign-in to School Magic</h2>
        <form className="w-full max-w-sm space-y-4">"  <Input type="text" placeholder="Mobile No" />
        <Input type="password" placeholder="Password" />

          <div className="flex items-center space-x-2">
          <Checkbox id="keepLoggedIn" />
          <label htmlFor="keepLoggedIn" className="text-sm">Keep me logged in</label>
          </div>

          <Button className="w-full">SIGN IN</Button>

          <a href="#" className="text-sm text-blue-600 hover:underline block text-center">
            Trouble in login? Request Access
          </a>
        </form>
      </div>
    </div>
)
}