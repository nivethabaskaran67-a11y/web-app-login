'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { MESSAGES } from '@/lib/messages';

export default function LoginPage() {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ mobile?: string; password?: string }>({});

  const validate = () => {
    const newErrors: { mobile?: string; password?: string } = {};

    if (!mobile.trim()) {
      newErrors.mobile = MESSAGES.MOBILE_REQUIRED;
    } else if (!/^\d{10}$/.test(mobile.trim())) {
      newErrors.mobile = MESSAGES.MOBILE_INVALID;
    }

    if (!password.trim()) {
      newErrors.password = MESSAGES.PASSWORD_REQUIRED;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // proceed with login
      console.log('Login submitted', { mobile, password });
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left side with branding */}
      <div className="w-1/2 bg-gray-900 text-white flex flex-col justify-between items-start p-10">
        <div>
          <img src="/logo-white.png" alt="TuTox Logo" className="w-24 h-auto mb-2" />
          
        </div>
        <div>
          <p className="italic max-w-md text-gray-200 leading-relaxed mb-2">
            "Education is not just about going to school and getting a degree.
            It's about widening your knowledge and absorbing the truth about life."
          </p>
          <span className="text-sm text-gray-400">- Shakuntala Devi</span>
        </div>
      </div>

      {/* Right side with login form */}
      <div className="w-1/2 flex flex-col justify-center items-center p-10">
        <img src="/logo-dark.png" alt="School Magic Logo" className="w-20 h-20 mb-4" />
        <h2 className="text-2xl font-semibold mb-6">Sign-in to School Magic</h2>
        <p className="text-gray-600 mb-6">Enter your mobile no and password to login</p>

        <form className="w-full max-w-sm space-y-4" onSubmit={handleSubmit}>
          <div>
            <Input
              type="text"
              placeholder="Mobile No"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
            {errors.mobile && (
              <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>
            )}
          </div>

          <div>
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox id="keepLoggedIn" />
            <label htmlFor="keepLoggedIn" className="text-sm">Keep me logged in</label>
          </div>

          <Button type="submit" className="w-full">SIGN IN</Button>

          <a href="#" className="text-sm text-blue-600 hover:underline block text-center">
            Trouble in login? Request Access
          </a>
        </form>
      </div>
    </div>
  );
}
