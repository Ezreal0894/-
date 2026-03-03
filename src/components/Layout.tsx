import { Link, useLocation, Outlet } from 'react-router-dom';
import { useUserStore } from '@/store/userStore';
import { Button } from '@/components/ui/button';
import { LogOut, User as UserIcon, Ticket, Home, MessageSquare, Settings, Users, BarChart, CheckSquare, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Navbar = () => {
  const { user, logout } = useUserStore();
  const location = useLocation();

  if (!user) return null;

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="border-b bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/swimmer/dashboard" className="text-xl font-bold text-blue-600 flex items-center gap-2">
          <Activity className="h-6 w-6" />
          PoolPass 泳池通
        </Link>
        
        <div className="flex items-center gap-4">
          <Link to="/swimmer/marketplace">
            <Button variant={isActive('/swimmer/marketplace') ? 'default' : 'ghost'}>
              票务中心
            </Button>
          </Link>
          <Link to="/swimmer/dashboard">
            <Button variant={isActive('/swimmer/dashboard') ? 'default' : 'ghost'}>
              我的票券
            </Button>
          </Link>
          <Link to="/swimmer/feedback">
            <Button variant={isActive('/swimmer/feedback') ? 'default' : 'ghost'}>
              体验留言
            </Button>
          </Link>
        </div>

        <div className="flex items-center gap-2 border-l pl-4">
          <span className="text-sm font-medium text-slate-600 hidden sm:inline-block">
            你好, {user.name}
          </span>
          <Button variant="ghost" size="icon" onClick={logout} title="退出登录">
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </nav>
  );
};

export const Sidebar = () => {
  const { user, logout } = useUserStore();
  const location = useLocation();

  if (!user) return null;

  const isActive = (path: string) => location.pathname === path;

  const staffLinks = [
    { href: '/staff/check-in', label: '门票核销', icon: CheckSquare },
    { href: '/staff/status', label: '场地状态更新', icon: Activity },
    { href: '/staff/tickets', label: '票务库存管理', icon: Ticket },
    { href: '/staff/messages', label: '回复留言', icon: MessageSquare },
  ];

  const adminLinks = [
    { href: '/admin/dashboard', label: '票务数据统计', icon: BarChart },
    { href: '/admin/users', label: '用户与员工管理', icon: Users },
    { href: '/admin/sessions', label: '泳池场次设置', icon: Settings },
    { href: '/admin/maintenance', label: '设备维护记录', icon: Activity },
  ];

  const links = user.role === 'admin' ? adminLinks : staffLinks;

  const roleName = user.role === 'admin' ? '系统管理员' : '工作人员';

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 h-screen flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Activity className="h-6 w-6 text-cyan-400" />
          PoolPass <span className="text-xs bg-slate-800 px-2 py-0.5 rounded text-slate-400 uppercase">{roleName}</span>
        </h1>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link key={link.href} to={link.href}>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-3",
                  isActive(link.href) 
                    ? "bg-blue-600 text-white hover:bg-blue-700" 
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center">
            <UserIcon className="h-4 w-4 text-slate-300" />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium truncate">{user.name}</p>
            <p className="text-xs text-slate-500 truncate">{user.email}</p>
          </div>
        </div>
        <Button variant="destructive" className="w-full justify-start gap-2" onClick={logout}>
          <LogOut className="h-4 w-4" />
          退出登录
        </Button>
      </div>
    </aside>
  );
};

export const MainLayout = () => {
  const { user } = useUserStore();

  if (!user) return null;

  if (user.role === 'swimmer') {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Outlet />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <Outlet />
      </main>
    </div>
  );
};
