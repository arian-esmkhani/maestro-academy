// stories/Card.stories.tsx
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    className: {
      control: 'text',
      description: 'کلاس‌های سفارشی برای کارد',
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

// 📦 استوری پایه - کارد ساده
export const Basic: Story = {
  render: (args) => (
    <Card {...args} className="w-[350px]">
      <CardHeader>
        <CardTitle>کارت نمونه</CardTitle>
        <CardDescription>
          این یک کارت ساده با محتوای پایه است
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>این محتوای اصلی کارت است. می‌توانید هر چیزی در اینجا قرار دهید.</p>
      </CardContent>
    </Card>
  ),
};

// 📝 استوری فرم - کارد با فرم
export const WithForm: Story = {
  render: (args) => (
    <Card {...args} className="w-[400px]">
      <CardHeader>
        <CardTitle>ایجاد پروژه</CardTitle>
        <CardDescription>
          پروژه جدید را در چند ثانیه ایجاد کنید
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">نام پروژه</Label>
              <Input id="name" placeholder="نام پروژه شما" />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="framework">فریمورک</Label>
              <Input id="framework" placeholder="فریمورک مورد استفاده" />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">لغو</Button>
        <Button>ایجاد</Button>
      </CardFooter>
    </Card>
  ),
};

// 👥 استوری تیم - کارد با اطلاعات کاربر
export const TeamMember: Story = {
  render: (args) => (
    <Card {...args} className="w-[300px]">
      <CardHeader className="text-center">
        <div className="w-16 h-16 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
          <span className="text-2xl">👤</span>
        </div>
        <CardTitle>علی محمدی</CardTitle>
        <CardDescription>توسعه‌دهنده فرانت‌اند</CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <div className="space-y-2">
          <p className="text-sm">۵ سال تجربه</p>
          <p className="text-sm text-muted-foreground">React, TypeScript, Next.js</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">مشاهده پروفایل</Button>
      </CardFooter>
    </Card>
  ),
};

// 📊 استوری آمار - کارد با اعداد و ارقام
export const Statistics: Story = {
  render: (args) => (
    <Card {...args} className="w-[280px]">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">فروش ماهانه</CardTitle>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="text-3xl font-bold">۱۲,۴۵۰,۰۰۰</div>
        <p className="text-sm text-green-600 mt-2">↑ ۱۲.۵٪ نسبت به ماه گذشته</p>
      </CardContent>
      <CardFooter className="bg-muted/50 py-3">
        <p className="text-xs text-muted-foreground">آخرین بروزرسانی: امروز</p>
      </CardFooter>
    </Card>
  ),
};

// 🛒 استوری محصول - کارد فروشگاهی
export const Product: Story = {
  render: (args) => (
    <Card {...args} className="w-[280px] overflow-hidden">
      <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
        <span className="text-4xl">📱</span>
      </div>
      <CardHeader className="pb-3">
        <CardTitle className="text-xl">گوشی هوشمند</CardTitle>
        <CardDescription>مدل ۲۰۲۴ - ۱۲۸ گیگابایت</CardDescription>
      </CardHeader>
      <CardContent className="pb-3">
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold">۱۲,۹۰۰,۰۰۰ تومان</span>
          <div className="flex text-amber-400">
            {"★".repeat(4)}<span className="text-muted-foreground">★</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">افزودن به سبد خرید</Button>
      </CardFooter>
    </Card>
  ),
};

// 🔧 استوری کامپوزیت - نمایش تمام قسمت‌ها
export const Composite: Story = {
  render: (args) => (
    <Card {...args} className="w-[400px]">
      <CardHeader>
        <CardTitle>کارت کامپوزیت</CardTitle>
        <CardDescription>
          نمایش تمام کامپوننت‌های کارت با هم
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-4">این بخش محتوای اصلی کارت است.</p>
        <div className="bg-muted p-4 rounded-lg">
          <p className="text-sm">این یک بخش جداگانه در محتواست</p>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col space-y-3">
        <div className="flex space-x-2 w-full">
          <Button variant="outline" className="flex-1">انصراف</Button>
          <Button className="flex-1">تایید</Button>
        </div>
        <p className="text-xs text-muted-foreground text-center">
          با کلیک بر روی تایید، قوانین را می‌پذیرید
        </p>
      </CardFooter>
    </Card>
  ),
};

// 📱 استوری رسپانسیو
export const Responsive: Story = {
  render: (args) => (
    <div className="flex flex-col md:flex-row gap-4">
      <Card {...args} className="w-full md:w-[300px]">
        <CardHeader>
          <CardTitle>کارت موبایل</CardTitle>
          <CardDescription>
            این کارت در موبایل فول‌عرض و در دسکتاپ ثابت است
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>محتوای رسپانسیو</p>
        </CardContent>
      </Card>
      
      <Card {...args} className="w-full md:w-[300px]">
        <CardHeader>
          <CardTitle>کارت موبایل</CardTitle>
          <CardDescription>
            این کارت در موبایل فول‌عرض و در دسکتاپ ثابت است
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>محتوای رسپانسیو</p>
        </CardContent>
      </Card>
    </div>
  ),
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
};

// 🎨 استوری واریانت‌های استایل
export const StyledVariants: Story = {
  render: (args) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="border-dashed border-2">
        <CardHeader>
          <CardTitle>حاشیه نقطه‌چین</CardTitle>
          <CardDescription>برای حالت پیش‌نویس یا درگ و دراپ</CardDescription>
        </CardHeader>
      </Card>
      
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>سایه بزرگ</CardTitle>
          <CardDescription>برای هایلایت کردن</CardDescription>
        </CardHeader>
      </Card>
      
      <Card className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
        <CardHeader>
          <CardTitle>گرادینت رنگی</CardTitle>
          <CardDescription className="text-blue-100">
            برای کارت‌های ویژه
          </CardDescription>
        </CardHeader>
      </Card>
      
      <Card className="border-l-4 border-l-green-500">
        <CardHeader>
          <CardTitle>حاشیه رنگی</CardTitle>
          <CardDescription>برای نشان دادن وضعیت</CardDescription>
        </CardHeader>
      </Card>
    </div>
  ),
};