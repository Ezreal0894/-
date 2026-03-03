import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { Calendar, Clock, Users, Trash2, Edit } from 'lucide-react';

interface Session {
  id: number;
  name: string;
  time: string;
  capacity: number;
  booked: number;
}

export const Sessions = () => {
  const [sessions, setSessions] = useState<Session[]>([
    { id: 1, name: '早场游泳', time: '06:00 - 10:00', capacity: 50, booked: 45 },
    { id: 2, name: '午后畅游', time: '12:00 - 16:00', capacity: 80, booked: 60 },
    { id: 3, name: '晚间放松', time: '18:00 - 22:00', capacity: 60, booked: 20 },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentSession, setCurrentSession] = useState<Session | null>(null);
  const [formData, setFormData] = useState<Omit<Session, 'id' | 'booked'>>({
    name: '',
    time: '',
    capacity: 0,
  });

  const handleAddSession = () => {
    setCurrentSession(null);
    setFormData({
      name: '',
      time: '',
      capacity: 50,
    });
    setIsModalOpen(true);
  };

  const handleEditSession = (session: Session) => {
    setCurrentSession(session);
    setFormData({
      name: session.name,
      time: session.time,
      capacity: session.capacity,
    });
    setIsModalOpen(true);
  };

  const handleDeleteSession = (id: number) => {
    if (window.confirm('确定要删除此场次吗？')) {
      setSessions(sessions.filter(session => session.id !== id));
    }
  };

  const handleSaveSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentSession) {
      // Edit existing session
      setSessions(sessions.map(session => 
        session.id === currentSession.id ? { ...session, ...formData } : session
      ));
    } else {
      // Add new session
      const newSession = {
        id: Math.max(...sessions.map(s => s.id), 0) + 1,
        booked: 0,
        ...formData,
      };
      setSessions([...sessions, newSession]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-900">场次设置</h1>
        <Button onClick={handleAddSession}>
          <Calendar className="mr-2 h-4 w-4" /> 添加场次
        </Button>
      </div>

      <div className="grid gap-6">
        {sessions.map((session) => (
          <Card key={session.id}>
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-6">
                <div className="h-12 w-12 bg-cyan-100 rounded-lg flex items-center justify-center text-cyan-600">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{session.name}</h3>
                  <p className="text-slate-500">{session.time}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-8">
                <div className="text-center">
                  <div className="text-sm text-slate-500 mb-1 flex items-center gap-1 justify-center">
                    <Users className="h-3 w-3" /> 容量
                  </div>
                  <div className="font-bold text-lg">{session.capacity}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-slate-500 mb-1">已预订</div>
                  <div className="font-bold text-lg text-blue-600">{session.booked}</div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => handleEditSession(session)}>
                    <Edit className="h-4 w-4 mr-2" /> 编辑
                  </Button>
                  <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600" onClick={() => handleDeleteSession(session.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={currentSession ? '编辑场次' : '添加场次'}
      >
        <form onSubmit={handleSaveSession} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">场次名称</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="例如：早场游泳"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">时间段</label>
            <Input
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              placeholder="例如：06:00 - 10:00"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">最大容量</label>
            <Input
              type="number"
              value={formData.capacity}
              onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) || 0 })}
              placeholder="请输入最大人数"
              required
              min="1"
            />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              取消
            </Button>
            <Button type="submit">
              保存
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
