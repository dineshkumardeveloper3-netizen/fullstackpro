import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { emailService, EmailTemplate } from '@/services/emailService';
import { 
  Mail, 
  Send, 
  Eye, 
  Edit, 
  Copy, 
  Download,
  Plus,
  Search,
  Filter,
  Users,
  BarChart3,
  AlertCircle
} from 'lucide-react';

export function EmailManagement() {
  const [activeTab, setActiveTab] = useState('templates');
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const tabs = [
    { id: 'templates', label: 'Email Templates', icon: Mail },
    { id: 'send', label: 'Send Campaign', icon: Send },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  // Mock analytics data
  const emailStats = {
    totalSent: 12450,
    delivered: 12234,
    opened: 8932,
    clicked: 2134,
    deliveryRate: 98.3,
    openRate: 73.0,
    clickRate: 17.4,
    bounceRate: 1.7,
  };

  const recentCampaigns = [
    {
      id: 1,
      name: 'New Collection Launch',
      template: 'custom',
      recipients: 2500,
      sent: '2024-01-18',
      openRate: 78.2,
      clickRate: 21.5,
      status: 'completed',
    },
    {
      id: 2,
      name: 'Welcome Series - Week 1',
      template: 'welcome',
      recipients: 145,
      sent: '2024-01-17',
      openRate: 82.4,
      clickRate: 19.3,
      status: 'completed',
    },
    {
      id: 3,
      name: 'Cart Abandonment',
      template: 'custom',
      recipients: 456,
      sent: '2024-01-16',
      openRate: 65.1,
      clickRate: 15.8,
      status: 'completed',
    },
  ];

  const renderTemplates = () => {
    const templates = emailService.getAllTemplates();

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Email Templates</h3>
          <Button className="bg-luxury-deep-forest hover:bg-luxury-sage">
            <Plus className="h-4 w-4 mr-2" />
            Create Template
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <div key={template.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-semibold text-foreground">{template.name}</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {template.variables?.length || 0} variables
                  </p>
                </div>
                <Badge className="bg-luxury-sage/10 text-luxury-sage">
                  Active
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {template.subject}
              </p>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedTemplate(template);
                    setIsPreviewMode(true);
                  }}
                >
                  <Eye className="h-3 w-3 mr-1" />
                  Preview
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="h-3 w-3 mr-1" />
                  Edit
                </Button>
                <Button variant="outline" size="sm">
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Template Preview Modal */}
        {isPreviewMode && selectedTemplate && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden">
              <div className="flex justify-between items-center p-6 border-b border-border">
                <h3 className="text-lg font-semibold">{selectedTemplate.name} Preview</h3>
                <Button variant="outline" onClick={() => setIsPreviewMode(false)}>
                  Close
                </Button>
              </div>
              <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(80vh - 120px)' }}>
                <div className="mb-4">
                  <Label className="text-sm font-medium">Subject Line</Label>
                  <p className="text-sm bg-muted p-2 rounded mt-1">{selectedTemplate.subject}</p>
                </div>
                <div className="border border-border rounded-lg overflow-hidden">
                  <div
                    className="p-4"
                    dangerouslySetInnerHTML={{
                      __html: selectedTemplate.htmlContent.replace(/{{(\w+)}}/g, '<span style="background: #f4d03f; padding: 2px 4px; border-radius: 2px;">$1</span>')
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderSendCampaign = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Send Email Campaign</h3>
      
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="campaignName">Campaign Name</Label>
              <Input
                id="campaignName"
                placeholder="e.g., New Collection Launch"
                className="mt-1"
              />
            </div>
            
            <div>
              <Label htmlFor="template">Email Template</Label>
              <Select>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select a template" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="welcome">Welcome Email</SelectItem>
                  <SelectItem value="orderConfirmation">Order Confirmation</SelectItem>
                  <SelectItem value="shipping">Shipping Notification</SelectItem>
                  <SelectItem value="custom">Create Custom</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="recipients">Recipients</Label>
              <Select>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select audience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Customers (842)</SelectItem>
                  <SelectItem value="premium">Premium Customers (234)</SelectItem>
                  <SelectItem value="new">New Customers (145)</SelectItem>
                  <SelectItem value="inactive">Inactive Customers (156)</SelectItem>
                  <SelectItem value="custom">Custom Segment</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="subject">Subject Line</Label>
              <Input
                id="subject"
                placeholder="Enter email subject"
                className="mt-1"
              />
            </div>
            
            <div>
              <Label htmlFor="preheader">Preheader Text</Label>
              <Input
                id="preheader"
                placeholder="Optional preview text"
                className="mt-1"
              />
            </div>
            
            <div>
              <Label htmlFor="sendTime">Send Time</Label>
              <Select>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="When to send" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="now">Send Now</SelectItem>
                  <SelectItem value="schedule">Schedule for Later</SelectItem>
                  <SelectItem value="optimal">Optimal Time</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        
        <div className="mt-6">
          <Label htmlFor="content">Email Content</Label>
          <Textarea
            id="content"
            placeholder="Enter your email content here..."
            className="mt-1 min-h-[200px]"
          />
        </div>
        
        <div className="flex gap-3 mt-6">
          <Button className="bg-luxury-deep-forest hover:bg-luxury-sage">
            <Send className="h-4 w-4 mr-2" />
            Send Campaign
          </Button>
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button variant="outline">
            Save Draft
          </Button>
        </div>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Email Analytics</h3>
      
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Sent</p>
              <p className="text-2xl font-bold text-foreground">{emailStats.totalSent.toLocaleString()}</p>
            </div>
            <Mail className="h-8 w-8 text-luxury-sage" />
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Delivery Rate</p>
              <p className="text-2xl font-bold text-green-600">{emailStats.deliveryRate}%</p>
            </div>
            <Users className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Open Rate</p>
              <p className="text-2xl font-bold text-blue-600">{emailStats.openRate}%</p>
            </div>
            <Eye className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Click Rate</p>
              <p className="text-2xl font-bold text-purple-600">{emailStats.clickRate}%</p>
            </div>
            <BarChart3 className="h-8 w-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Recent Campaigns */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-lg font-semibold">Recent Campaigns</h4>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-4 font-medium">Campaign</th>
                <th className="text-left p-4 font-medium">Template</th>
                <th className="text-left p-4 font-medium">Recipients</th>
                <th className="text-left p-4 font-medium">Sent Date</th>
                <th className="text-left p-4 font-medium">Open Rate</th>
                <th className="text-left p-4 font-medium">Click Rate</th>
                <th className="text-left p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentCampaigns.map((campaign) => (
                <tr key={campaign.id} className="border-b border-border">
                  <td className="p-4 font-medium">{campaign.name}</td>
                  <td className="p-4 text-muted-foreground">{campaign.template}</td>
                  <td className="p-4">{campaign.recipients.toLocaleString()}</td>
                  <td className="p-4 text-muted-foreground">
                    {new Date(campaign.sent).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <span className="text-blue-600 font-medium">{campaign.openRate}%</span>
                  </td>
                  <td className="p-4">
                    <span className="text-purple-600 font-medium">{campaign.clickRate}%</span>
                  </td>
                  <td className="p-4">
                    <Badge className="bg-green-100 text-green-800">
                      {campaign.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'templates':
        return renderTemplates();
      case 'send':
        return renderSendCampaign();
      case 'analytics':
        return renderAnalytics();
      default:
        return <div>Coming soon...</div>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Email Management</h2>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Email Service Status */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-sm font-medium text-green-800">Email Service Active</span>
          <span className="text-sm text-green-600">• All templates loaded • Ready to send</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-4 px-1 border-b-2 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-luxury-sage text-luxury-deep-forest'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      {renderTabContent()}
    </div>
  );
}
