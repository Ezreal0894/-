import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { Reply, CheckCircle2 } from 'lucide-react';

interface Message {
  id: number;
  user: string;
  text: string;
  time: string;
  status: 'unread' | 'read' | 'replied';
  reply?: string;
}

export const Messages = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, user: '张三', text: '今天的水有点凉。', time: '上午 10:30', status: 'unread' },
    { id: 2, user: '李四', text: '设施很棒！喜欢新的储物柜。', time: '昨天', status: 'read' },
    { id: 3, user: '王五', text: '节假日泳池开放吗？', time: '2天前', status: 'read' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentMessage, setCurrentMessage] = useState<Message | null>(null);
  const [replyText, setReplyText] = useState('');

  const handleReply = (msg: Message) => {
    setCurrentMessage(msg);
    setReplyText('');
    setIsModalOpen(true);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentMessage) {
      setMessages(messages.map(msg => 
        msg.id === currentMessage.id 
          ? { ...msg, status: 'replied', reply: replyText } 
          : msg
      ));
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">消息中心</h1>

      <div className="space-y-4">
        {messages.map((msg) => (
          <Card key={msg.id} className={msg.status === 'unread' ? 'border-l-4 border-l-blue-500' : ''}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
                    {msg.user.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{msg.user}</h4>
                    <span className="text-xs text-slate-500">{msg.time}</span>
                  </div>
                </div>
                {msg.status === 'unread' && (
                  <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-medium">新消息</span>
                )}
                {msg.status === 'replied' && (
                  <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" /> 已回复
                  </span>
                )}
              </div>
              
              <div className="ml-12 space-y-4">
                <p className="text-slate-700">{msg.text}</p>
                
                {msg.reply && (
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-sm text-slate-600">
                    <span className="font-semibold text-slate-900 block mb-1">回复:</span>
                    {msg.reply}
                  </div>
                )}

                {msg.status !== 'replied' && (
                  <Button variant="outline" size="sm" onClick={() => handleReply(msg)}>
                    <Reply className="mr-2 h-3 w-3" /> 回复
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`回复 ${currentMessage?.user}`}
      >
        <form onSubmit={handleSendReply} className="space-y-4">
          <div className="bg-slate-50 p-3 rounded-md text-sm text-slate-600 mb-4">
            <span className="font-medium text-slate-900 block mb-1">用户留言:</span>
            {currentMessage?.text}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">回复内容</label>
            <textarea
              className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="请输入回复内容..."
              required
            />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              取消
            </Button>
            <Button type="submit">
              发送回复
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
