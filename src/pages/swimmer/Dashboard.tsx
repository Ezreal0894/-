import { useState } from 'react';
import { useTicketStore, Ticket } from '@/store/ticketStore';
import { useUserStore } from '@/store/userStore';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { QrCode, Calendar, Clock, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export const Dashboard = () => {
  const { userTickets, ticketTypes } = useTicketStore();
  const { user } = useUserStore();
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);

  const myTickets = userTickets.filter(t => t.userId === user?.id);
  const activeTickets = myTickets.filter(t => t.status === 'active');
  const pastTickets = myTickets.filter(t => t.status !== 'active');

  const getTicketName = (typeId: string) => ticketTypes.find(t => t.id === typeId)?.name || '未知票券';

  const handleShowQr = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsQrModalOpen(true);
  };

  const getSessionName = (s: string) => {
    switch(s) {
      case 'Morning': return '早场';
      case 'Afternoon': return '午场';
      case 'Evening': return '晚场';
      default: return s;
    }
  };

  const getStatusName = (s: string) => {
    switch(s) {
      case 'active': return '有效';
      case 'used': return '已使用';
      case 'expired': return '已过期';
      default: return s;
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">我的票券</h1>
        <p className="text-slate-500">管理您的预约和入场通行证。</p>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <QrCode className="h-5 w-5 text-blue-600" /> 有效票券
        </h2>
        {activeTickets.length === 0 ? (
          <Card className="bg-slate-50 border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <AlertCircle className="h-10 w-10 text-slate-300 mb-2" />
              <p className="text-slate-500">暂无有效票券。</p>
              <Button variant="link" className="mt-2">前往票务中心</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeTickets.map((ticket) => (
              <Card key={ticket.id} className="border-l-4 border-l-blue-500">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{getTicketName(ticket.typeId)}</CardTitle>
                  <CardDescription className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {format(new Date(ticket.purchaseDate), 'yyyy年MM月dd日', { locale: zhCN })}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pb-2">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <Clock className="h-4 w-4 text-cyan-500" /> {getSessionName(ticket.session)}
                  </div>
                  <div className="mt-2 text-xs text-slate-400 uppercase tracking-wider">
                    ID: {ticket.id}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" onClick={() => handleShowQr(ticket)}>
                    <QrCode className="mr-2 h-4 w-4" /> 出示入场核销码
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4 text-slate-500">购票记录</h2>
        <div className="space-y-2">
          {pastTickets.map((ticket) => (
            <div key={ticket.id} className="flex items-center justify-between p-4 bg-white rounded-lg border text-slate-500 opacity-75">
              <div>
                <p className="font-medium">{getTicketName(ticket.typeId)}</p>
                <p className="text-xs">{format(new Date(ticket.purchaseDate), 'yyyy年MM月dd日', { locale: zhCN })} • {getSessionName(ticket.session)}</p>
              </div>
              <span className="px-2 py-1 rounded-full text-xs bg-slate-100 text-slate-600 capitalize">
                {getStatusName(ticket.status)}
              </span>
            </div>
          ))}
          {pastTickets.length === 0 && <p className="text-sm text-slate-400 italic">暂无历史记录。</p>}
        </div>
      </section>

      <Modal isOpen={isQrModalOpen} onClose={() => setIsQrModalOpen(false)} title="入场通行证">
        <div className="flex flex-col items-center justify-center p-6 space-y-4">
          <div className="w-48 h-48 bg-white p-2 rounded-lg border-2 border-slate-900 flex items-center justify-center">
            {/* Simulated QR Code */}
            <div className="w-full h-full bg-slate-900 pattern-grid-lg opacity-90" style={{ backgroundImage: 'radial-gradient(#fff 2px, transparent 2px)', backgroundSize: '10px 10px' }}></div>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-blue-600">{selectedTicket && getTicketName(selectedTicket.typeId)}</p>
            <p className="text-sm text-slate-500">请在入口处出示此码</p>
            <p className="text-xs font-mono mt-2 bg-slate-100 px-2 py-1 rounded">{selectedTicket?.qrCode}</p>
          </div>
        </div>
      </Modal>
    </div>
  );
};
