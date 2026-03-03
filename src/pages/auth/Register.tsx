import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore, UserRole } from '@/store/userStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity } from 'lucide-react';

export const Register = () => {
  const navigate = useNavigate();
  const { login } = useUserStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('swimmer');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('两次输入的密码不一致');
      return;
    }
    // Mock registration logic
    const mockUser = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      role,
    };
    login(mockUser);
    
    if (role === 'swimmer') navigate('/swimmer/dashboard');
    else if (role === 'staff') navigate('/staff/check-in');
    else if (role === 'admin') navigate('/admin/dashboard');
  };

  const getRoleName = (r: UserRole) => {
    switch(r) {
      case 'swimmer': return '游泳爱好者';
      case 'staff': return '工作人员';
      case 'admin': return '系统管理员';
      default: return r;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto bg-blue-100 p-3 rounded-full w-fit mb-4">
            <Activity className="h-8 w-8 text-blue-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-blue-900">注册 PoolPass 账号</CardTitle>
          <CardDescription>创建一个新账户以开始使用</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">姓名</label>
              <Input 
                type="text" 
                placeholder="请输入您的姓名..." 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                required 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">电子邮箱</label>
              <Input 
                type="email" 
                placeholder="请输入邮箱地址..." 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">密码</label>
              <Input 
                type="password" 
                placeholder="请输入密码..." 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">确认密码</label>
              <Input 
                type="password" 
                placeholder="请再次输入密码..." 
                value={confirmPassword} 
                onChange={(e) => setConfirmPassword(e.target.value)}
                required 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">选择角色</label>
              <div className="grid grid-cols-3 gap-2">
                {(['swimmer', 'staff', 'admin'] as const).map((r) => (
                  <Button
                    key={r}
                    type="button"
                    variant={role === r ? 'default' : 'outline'}
                    onClick={() => setRole(r)}
                    className="text-xs px-1"
                  >
                    {getRoleName(r)}
                  </Button>
                ))}
              </div>
            </div>
            <Button type="submit" className="w-full">注册</Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center">
          <p className="text-sm text-slate-500">
            已有账号? <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => navigate('/login')}>立即登录</span>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};
