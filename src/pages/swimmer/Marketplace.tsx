import { useState } from 'react';
import { useTicketStore, TicketType } from '@/store/ticketStore';
import { useUserStore } from '@/store/userStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Modal } from '@/components/ui/modal';
import { Check, ShoppingCart } from 'lucide-react';

export const Marketplace = () => {
  const { ticketTypes, addTicket } = useTicketStore();
  const { user } = useUserStore();
  const [selectedTicket, setSelectedTicket] = useState<TicketType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [session, setSession] = useState<'Morning' | 'Afternoon' | 'Evening'>('Morning');
  const [quantity, setQuantity] = useState(1);

  const handleBuyClick = (ticket: TicketType) => {
    setSelectedTicket(ticket);
    setIsModalOpen(true);
  };

  const handleConfirmPurchase = () => {
    if (!selectedTicket || !user) return;

    for (let i = 0; i < quantity; i++) {
      addTicket({
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id,
        typeId: selectedTicket.id,
        purchaseDate: new Date().toISOString(),
        session,
        status: 'active',
        qrCode: `QR-${Math.random().toString(36).substr(2, 9)}`,
      });
    }
    setIsModalOpen(false);
    alert('购票成功!');
  };

  const getSessionName = (s: string) => {
    switch(s) {
      case 'Morning': return '早场';
      case 'Afternoon': return '午场';
      case 'Evening': return '晚场';
      default: return s;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">票务中心</h1>
          <p className="text-slate-500">选择最适合您的游泳通行证。</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ticketTypes.map((ticket) => (
          <Card key={ticket.id} className="flex flex-col hover:shadow-lg transition-shadow border-blue-100">
            <CardHeader>
              <CardTitle className="text-xl text-blue-700">{ticket.name}</CardTitle>
              <CardDescription>{ticket.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="text-3xl font-bold text-slate-900 mb-4">
                ¥{ticket.price}
                <span className="text-sm font-normal text-slate-500 ml-1">/ {ticket.validity}</span>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" /> 通用泳池区域
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" /> 包含储物柜使用
                </li>
                {ticket.price > 100 && (
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" /> 优先泳道权益
                  </li>
                )}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={() => handleBuyClick(ticket)}>
                <ShoppingCart className="mr-2 h-4 w-4" /> 立即购票
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="确认订单">
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 rounded-lg">
            <h3 className="font-semibold text-lg">{selectedTicket?.name}</h3>
            <p className="text-slate-500 text-sm">{selectedTicket?.description}</p>
            <div className="mt-2 font-bold text-xl">¥{selectedTicket?.price} x {quantity}</div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">预约场次</label>
            <div className="grid grid-cols-3 gap-2">
              {(['Morning', 'Afternoon', 'Evening'] as const).map((s) => (
                <Button
                  key={s}
                  variant={session === s ? 'default' : 'outline'}
                  onClick={() => setSession(s)}
                  size="sm"
                >
                  {getSessionName(s)}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">数量</label>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</Button>
              <span className="font-bold w-8 text-center">{quantity}</span>
              <Button variant="outline" size="icon" onClick={() => setQuantity(quantity + 1)}>+</Button>
            </div>
          </div>

          <div className="pt-4">
            <Button className="w-full" size="lg" onClick={handleConfirmPurchase}>
              确认支付 ¥{((selectedTicket?.price || 0) * quantity).toFixed(2)}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
