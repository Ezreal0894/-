import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Users, Droplets, Thermometer } from 'lucide-react';

export const Status = () => {
  // Mock data
  const occupancy = 45;
  const capacity = 120;
  const phLevel = 7.4;
  const temp = 26;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">场地状态监控</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">当前在场人数</CardTitle>
            <Users className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{occupancy} / {capacity}</div>
            <p className="text-xs text-slate-500 mb-4">泳池内人数</p>
            <Progress value={(occupancy / capacity) * 100} className="h-2" />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">水质 pH 值</CardTitle>
            <Droplets className="h-4 w-4 text-cyan-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{phLevel}</div>
            <p className="text-xs text-slate-500">最佳范围: 7.2 - 7.8</p>
            <div className="mt-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500"></span>
              <span className="text-sm text-green-600 font-medium">安全</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">水温</CardTitle>
            <Thermometer className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{temp}°C</div>
            <p className="text-xs text-slate-500">目标温度: 26°C - 28°C</p>
             <div className="mt-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
              <span className="text-sm text-yellow-600 font-medium">加热中</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>场次安排</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {['早场 (06:00 - 10:00)', '午场 (12:00 - 16:00)', '晚场 (18:00 - 22:00)'].map((session, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border">
                  <span className="font-medium">{session}</span>
                  <span className={`px-2 py-1 rounded text-xs ${i === 1 ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-600'}`}>
                    {i === 1 ? '进行中' : '计划中'}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
