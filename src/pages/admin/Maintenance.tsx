import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { Wrench, AlertTriangle, Plus } from 'lucide-react';

interface MaintenanceLog {
  id: number;
  item: string;
  status: '正常运行' | '警告' | '严重故障';
  lastCheck: string;
  technician: string;
  description?: string;
}

export const Maintenance = () => {
  const [logs, setLogs] = useState<MaintenanceLog[]>([
    { id: 1, item: '主泵', status: '正常运行', lastCheck: '2小时前', technician: '张三', description: '运行平稳，无异常噪音。' },
    { id: 2, item: '过滤系统', status: '警告', lastCheck: '1天前', technician: '李四', description: '滤芯需更换，水流略有减缓。' },
    { id: 3, item: '加热装置', status: '正常运行', lastCheck: '3小时前', technician: '张三', description: '温度控制正常。' },
    { id: 4, item: '氯气分配器', status: '严重故障', lastCheck: '刚刚', technician: '王五', description: '分配器堵塞，需立即维修。' },
  ]);

  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [currentLog, setCurrentLog] = useState<MaintenanceLog | null>(null);
  const [formData, setFormData] = useState<Omit<MaintenanceLog, 'id' | 'lastCheck'>>({
    item: '',
    status: '警告',
    technician: '',
    description: '',
  });

  const handleReportIssue = () => {
    setFormData({
      item: '',
      status: '警告',
      technician: '',
      description: '',
    });
    setIsReportModalOpen(true);
  };

  const handleUpdateStatus = (log: MaintenanceLog) => {
    setCurrentLog(log);
    setFormData({
      item: log.item,
      status: log.status,
      technician: log.technician,
      description: log.description || '',
    });
    setIsUpdateModalOpen(true);
  };

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    const newLog: MaintenanceLog = {
      id: Math.max(...logs.map(l => l.id), 0) + 1,
      lastCheck: '刚刚',
      ...formData,
    };
    setLogs([newLog, ...logs]);
    setIsReportModalOpen(false);
  };

  const handleSubmitUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentLog) {
      setLogs(logs.map(log => 
        log.id === currentLog.id 
          ? { ...log, ...formData, lastCheck: '刚刚' } 
          : log
      ));
    }
    setIsUpdateModalOpen(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case '正常运行': return 'bg-green-100 text-green-700 border-green-500';
      case '警告': return 'bg-yellow-100 text-yellow-700 border-yellow-500';
      case '严重故障': return 'bg-red-100 text-red-700 border-red-500';
      default: return 'bg-gray-100 text-gray-700 border-gray-500';
    }
  };

  const getBorderColor = (status: string) => {
    switch (status) {
      case '正常运行': return 'border-l-4 border-green-500';
      case '警告': return 'border-l-4 border-yellow-500';
      case '严重故障': return 'border-l-4 border-red-500';
      default: return 'border-l-4 border-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-900">维护记录</h1>
        <Button variant="destructive" onClick={handleReportIssue}>
          <AlertTriangle className="mr-2 h-4 w-4" /> 报告问题
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {logs.map((log) => (
          <Card key={log.id} className={`${getBorderColor(log.status)} shadow-sm hover:shadow-md transition-shadow`}>
            <CardHeader className="pb-2">
              <CardTitle className="flex justify-between items-center">
                <span className="text-lg font-semibold">{log.item}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  log.status === '正常运行' ? 'bg-green-100 text-green-700' :
                  log.status === '警告' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {log.status}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex justify-between border-b pb-2">
                  <span className="text-slate-500">上次检查</span>
                  <span className="font-medium">{log.lastCheck}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-slate-500">技术员</span>
                  <span className="font-medium">{log.technician}</span>
                </div>
                {log.description && (
                  <div className="pt-1">
                    <span className="text-slate-500 block mb-1">问题描述:</span>
                    <p className="text-slate-800 bg-slate-50 p-2 rounded text-xs leading-relaxed">
                      {log.description}
                    </p>
                  </div>
                )}
                <div className="pt-2 flex justify-end">
                  <Button variant="outline" size="sm" onClick={() => handleUpdateStatus(log)}>
                    <Wrench className="mr-2 h-3 w-3" /> 更新状态
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Report Issue Modal */}
      <Modal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        title="报告设备问题"
      >
        <form onSubmit={handleSubmitReport} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">设备名称</label>
            <Input
              value={formData.item}
              onChange={(e) => setFormData({ ...formData, item: e.target.value })}
              placeholder="例如：主泵"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">当前状态</label>
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
            >
              <option value="警告">警告</option>
              <option value="严重故障">严重故障</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">技术员</label>
            <Input
              value={formData.technician}
              onChange={(e) => setFormData({ ...formData, technician: e.target.value })}
              placeholder="请输入技术员姓名"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">问题描述</label>
            <textarea
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="请详细描述设备出现的问题..."
              required
            />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button type="button" variant="outline" onClick={() => setIsReportModalOpen(false)}>
              取消
            </Button>
            <Button type="submit" variant="destructive">
              提交报告
            </Button>
          </div>
        </form>
      </Modal>

      {/* Update Status Modal */}
      <Modal
        isOpen={isUpdateModalOpen}
        onClose={() => setIsUpdateModalOpen(false)}
        title="更新设备状态"
      >
        <form onSubmit={handleSubmitUpdate} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">设备名称</label>
            <Input
              value={formData.item}
              disabled
              className="bg-slate-100"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">更新状态</label>
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
            >
              <option value="正常运行">正常运行</option>
              <option value="警告">警告</option>
              <option value="严重故障">严重故障</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">技术员</label>
            <Input
              value={formData.technician}
              onChange={(e) => setFormData({ ...formData, technician: e.target.value })}
              placeholder="请输入技术员姓名"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">维护备注</label>
            <textarea
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="请输入维护详情或备注..."
            />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button type="button" variant="outline" onClick={() => setIsUpdateModalOpen(false)}>
              取消
            </Button>
            <Button type="submit">
              更新状态
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
