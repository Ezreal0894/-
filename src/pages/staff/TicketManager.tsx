import React, { useState } from 'react';
import { useTicketStore, TicketType } from '@/store/ticketStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { Plus, Tag, Trash2 } from 'lucide-react';

export const TicketManager = () => {
  const { ticketTypes, setTicketTypes } = useTicketStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<Omit<TicketType, 'id'>>({
    name: '',
    price: 0,
    description: '',
    validity: '',
  });

  const handleAddTicket = () => {
    setFormData({
      name: '',
      price: 0,
      description: '',
      validity: '',
    });
    setIsModalOpen(true);
  };

  const handleDeleteTicket = (id: string) => {
    if (window.confirm('确定要删除此票种吗？')) {
      setTicketTypes(ticketTypes.filter(t => t.id !== id));
    }
  };

  const handleSaveTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const newTicket: TicketType = {
      id: Date.now().toString(),
      ...formData,
    };
    setTicketTypes([...ticketTypes, newTicket]);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-900">票务管理</h1>
        <Button onClick={handleAddTicket}>
          <Plus className="mr-2 h-4 w-4" /> 添加票种
        </Button>
      </div>

      <div className="grid gap-4">
        {ticketTypes.map((ticket) => (
          <Card key={ticket.id}>
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Tag className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{ticket.name}</h3>
                  <p className="text-slate-500 text-sm">{ticket.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="font-bold text-xl">¥{ticket.price}</div>
                  <div className="text-sm text-slate-500">{ticket.validity}</div>
                </div>
                <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600" onClick={() => handleDeleteTicket(ticket.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tag className="h-5 w-5" /> 限时特惠控制
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4 opacity-90">接下来的2小时内，所有单次入场券将享受8折优惠。</p>
          <Button variant="secondary" className="bg-white text-blue-600 hover:bg-slate-100">
            开启限时特惠
          </Button>
        </CardContent>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="添加新票种"
      >
        <form onSubmit={handleSaveTicket} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">票种名称</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="例如：周末畅游票"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">价格 (¥)</label>
            <Input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
              placeholder="请输入价格"
              required
              min="0"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">有效期</label>
            <Input
              value={formData.validity}
              onChange={(e) => setFormData({ ...formData, validity: e.target.value })}
              placeholder="例如：1天"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">描述</label>
            <textarea
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="请输入票种描述..."
              required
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
