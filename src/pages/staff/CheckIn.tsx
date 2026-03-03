import { useState } from 'react';
import { useTicketStore } from '@/store/ticketStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { QrCode, Search, CheckCircle, XCircle } from 'lucide-react';

export const CheckIn = () => {
  const { userTickets, useTicket } = useTicketStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [scanResult, setScanResult] = useState<'success' | 'fail' | null>(null);
  const [scannedTicket, setScannedTicket] = useState<any>(null);

  const handleScan = () => {
    // Simulate scanning a random ticket or finding by ID
    const ticket = userTickets.find(t => t.id === searchQuery || t.qrCode === searchQuery);
    
    if (ticket && ticket.status === 'active') {
      setScanResult('success');
      setScannedTicket(ticket);
      useTicket(ticket.id);
    } else {
      setScanResult('fail');
      setScannedTicket(null);
    }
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
    <div className="max-w-2xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-slate-900">门票核销</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>扫描票券</CardTitle>
          <CardDescription>输入票券ID或扫描二维码</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input 
              placeholder="请输入票券ID (例如: QR-123)" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button onClick={handleScan}>
              <Search className="mr-2 h-4 w-4" /> 核销
            </Button>
          </div>
          
          <div className="relative border-2 border-dashed border-slate-300 rounded-lg p-12 flex flex-col items-center justify-center text-slate-400 hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => {
             // Simulate a successful scan for demo purposes if empty
             if (!searchQuery) {
               const mockTicket = userTickets[0];
               if (mockTicket) {
                 setSearchQuery(mockTicket.id);
                 handleScan();
               } else {
                 alert("系统中暂无票券可供模拟扫描。请先购买一张！");
               }
             } else {
               handleScan();
             }
          }}>
            <QrCode className="h-16 w-16 mb-4" />
            <p>点击模拟摄像头扫描</p>
          </div>
        </CardContent>
      </Card>

      {scanResult && (
        <div className={`p-6 rounded-lg border flex items-center gap-4 animate-in fade-in slide-in-from-bottom-4 ${
          scanResult === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'
        }`}>
          {scanResult === 'success' ? (
            <>
              <CheckCircle className="h-12 w-12 text-green-600" />
              <div>
                <h3 className="font-bold text-lg">允许入场</h3>
                <p>票券ID: {scannedTicket?.id}</p>
                <p className="text-sm opacity-75">场次: {getSessionName(scannedTicket?.session)}</p>
              </div>
            </>
          ) : (
            <>
              <XCircle className="h-12 w-12 text-red-600" />
              <div>
                <h3 className="font-bold text-lg">拒绝入场</h3>
                <p>无效或已过期的票券。</p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
