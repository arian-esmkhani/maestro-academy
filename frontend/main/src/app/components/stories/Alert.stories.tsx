// stories/Alert.stories.tsx
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Alert, AlertTitle, AlertDescription } from '@/app/components/ui/alert';
import { Button } from '@/app/components/ui/button';
import { 
  InfoIcon, 
  AlertTriangleIcon, 
  CheckCircle2Icon, 
  XCircleIcon 
} from 'lucide-react';

const meta = {
  title: 'Components/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'destructive', 'warning', 'success'],
      description: 'نوع آلرت'
    },
    className: {
      control: 'text',
      description: 'کلاس‌های سفارشی'
    },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

// استوری پایه - انواع مختلف آلرت
export const Default: Story = {
  render: (args) => (
    <div className="space-y-4 max-w-md">
      <Alert {...args}>
        <InfoIcon className="h-4 w-4" />
        <AlertTitle>اطلاع رسانی</AlertTitle>
        <AlertDescription>
          این یک پیام اطلاع‌رسانی معمولی است.
        </AlertDescription>
      </Alert>

      <Alert variant="destructive">
        <XCircleIcon className="h-4 w-4" />
        <AlertTitle>خطا</AlertTitle>
        <AlertDescription>
          عملیات با خطا مواجه شد. لطفاً دوباره تلاش کنید.
        </AlertDescription>
      </Alert>

      <Alert variant="warning">
        <AlertTriangleIcon className="h-4 w-4" />
        <AlertTitle>هشدار</AlertTitle>
        <AlertDescription>
          این عمل قابل بازگشت نیست. لطفاً مطمئن شوید.
        </AlertDescription>
      </Alert>

      <Alert variant="success">
        <CheckCircle2Icon className="h-4 w-4" />
        <AlertTitle>موفقیت</AlertTitle>
        <AlertDescription>
          عملیات با موفقیت انجام شد.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

// استوری بدون آیکون
export const WithoutIcon: Story = {
  render: (args) => (
    <div className="space-y-4 max-w-md">
      <Alert variant="default">
        <AlertTitle>عنوان بدون آیکون</AlertTitle>
        <AlertDescription>
          این آلرت بدون آیکون نمایش داده می‌شود.
        </AlertDescription>
      </Alert>

      <Alert variant="destructive">
        <AlertTitle>خطای بدون آیکون</AlertTitle>
        <AlertDescription>
          پیام خطا بدون آیکون مخصوص.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

// استوری با محتوای طولانی
export const LongContent: Story = {
  render: (args) => (
    <Alert {...args} className="max-w-2xl">
      <InfoIcon className="h-4 w-4" />
      <AlertTitle>پیام مهم سیستم</AlertTitle>
      <AlertDescription>
        این یک پیام مهم است که ممکن است شامل اطلاعات مفصلی باشد. لطفاً با دقت مطالعه کنید. 
        این پیام می‌تواند شامل چندین پاراگراف باشد و نیاز به توجه ویژه دارد.
        
        بخش دوم پیام که اطلاعات تکمیلی را ارائه می‌دهد. این بخش نیز باید به دقت 
        خوانده شود تا از بروز هرگونه مشکل جلوگیری شود.
      </AlertDescription>
    </Alert>
  ),
};

// استوری با اقدامات
export const WithActions: Story = {
  render: (args) => (
    <div className="space-y-4 max-w-md">
      <Alert variant="warning">
        <AlertTriangleIcon className="h-4 w-4" />
        <div className="flex-1">
          <AlertTitle>حذف حساب کاربری</AlertTitle>
          <AlertDescription>
            آیا مطمئن هستید که می‌خواهید حساب کاربری خود را حذف کنید؟ 
            این عمل غیرقابل بازگشت است.
          </AlertDescription>
          <div className="flex gap-2 mt-3">
            <Button variant="outline" size="sm">لغو</Button>
            <Button variant="destructive" size="sm">حذف حساب</Button>
          </div>
        </div>
      </Alert>

      <Alert variant="success">
        <CheckCircle2Icon className="h-4 w-4" />
        <div className="flex-1">
          <AlertTitle>بروزرسانی موجود</AlertTitle>
          <AlertDescription>
            نسخه جدید برنامه آماده است. برای نصب بروزرسانی اقدام کنید.
          </AlertDescription>
          <div className="flex gap-2 mt-3">
            <Button size="sm">نصب بروزرسانی</Button>
            <Button variant="outline" size="sm">بعداً</Button>
          </div>
        </div>
      </Alert>
    </div>
  ),
};

// استوری رسپانسیو
export const Responsive: Story = {
  render: (args) => (
    <div className="w-full max-w-4xl space-y-4">
      <Alert variant="default" className="mx-auto max-w-sm sm:max-w-md md:max-w-lg">
        <InfoIcon className="h-4 w-4" />
        <AlertTitle className="text-sm sm:text-base">آلرت رسپانسیو</AlertTitle>
        <AlertDescription className="text-xs sm:text-sm">
          این آلرت در دستگاه‌های مختلف به صورت رسپانسیو نمایش داده می‌شود.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Alert variant="warning">
          <AlertTriangleIcon className="h-4 w-4" />
          <AlertTitle className="text-sm">هشدار کوچک</AlertTitle>
          <AlertDescription className="text-xs">
            پیام هشدار در ستون اول
          </AlertDescription>
        </Alert>

        <Alert variant="success">
          <CheckCircle2Icon className="h-4 w-4" />
          <AlertTitle className="text-sm">موفقیت کوچک</AlertTitle>
          <AlertDescription className="text-xs">
            پیام موفقیت در ستون دوم
          </AlertDescription>
        </Alert>
      </div>
    </div>
  ),
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
};

// استوری واریانت‌های سفارشی
export const CustomVariants: Story = {
  render: (args) => (
    <div className="space-y-4 max-w-md">
      <Alert className="border-blue-200 bg-blue-50 text-blue-900 [&>svg]:text-blue-600">
        <InfoIcon className="h-4 w-4" />
        <AlertTitle>آلرت سفارشی آبی</AlertTitle>
        <AlertDescription>
          این یک آلرت با استایل سفارشی آبی است.
        </AlertDescription>
      </Alert>

      <Alert className="border-purple-200 bg-purple-50 text-purple-900 [&>svg]:text-purple-600">
        <InfoIcon className="h-4 w-4" />
        <AlertTitle>آلرت سفارشی بنفش</AlertTitle>
        <AlertDescription>
          این یک آلرت با استایل سفارشی بنفش است.
        </AlertDescription>
      </Alert>

      <Alert className="border-2 border-dashed border-gray-300 bg-gray-50">
        <AlertTitle>آلرت با حاشیه نقطه‌چین</AlertTitle>
        <AlertDescription>
          استایل متفاوت برای حالت‌های خاص
        </AlertDescription>
      </Alert>
    </div>
  ),
};

// استوری حالت‌های مختلف
export const States: Story = {
  render: (args) => (
    <div className="space-y-4 max-w-md">
      <Alert variant="default">
        <AlertTitle>حالت عادی</AlertTitle>
        <AlertDescription>
          آلرت با وضعیت معمولی
        </AlertDescription>
      </Alert>

      <Alert variant="destructive" className="border-red-300 bg-red-100">
        <AlertTitle>حالت خطا</AlertTitle>
        <AlertDescription>
          آلرت برای نمایش خطاها
        </AlertDescription>
      </Alert>

      <Alert variant="warning" className="border-amber-300 bg-amber-100">
        <AlertTitle>حالت هشدار</AlertTitle>
        <AlertDescription>
          آلرت برای هشدارهای مهم
        </AlertDescription>
      </Alert>

      <Alert variant="success" className="border-emerald-300 bg-emerald-100">
        <AlertTitle>حالت موفقیت</AlertTitle>
        <AlertDescription>
          آلرت برای پیام‌های موفقیت
        </AlertDescription>
      </Alert>
    </div>
  ),
};

// استوری ترکیبی با کامپوننت‌های دیگر
export const Combined: Story = {
  render: (args) => (
    <div className="max-w-2xl space-y-6">
      <Alert variant="warning">
        <AlertTriangleIcon className="h-4 w-4" />
        <AlertTitle>تغییرات سیستم</AlertTitle>
        <AlertDescription>
          در تاریخ ۱۴۰۲/۱۰/۱۵ تغییرات مهمی در سیستم اعمال خواهد شد. 
          لطفاً از اطلاعات خود نسخه پشتیبان تهیه کنید.
        </AlertDescription>
      </Alert>

      <div className="bg-card border rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">فرم نمونه</h3>
        <p className="text-sm text-muted-foreground mb-4">
          این یک فرم نمونه در کنار آلرت است.
        </p>
        <div className="flex gap-2">
          <Button>تأیید</Button>
          <Button variant="outline">انصراف</Button>
        </div>
      </div>

      <Alert variant="success">
        <CheckCircle2Icon className="h-4 w-4" />
        <AlertTitle>پایان عملیات</AlertTitle>
        <AlertDescription>
          تمام مراحل با موفقیت به پایان رسید.
        </AlertDescription>
      </Alert>
    </div>
  ),
};