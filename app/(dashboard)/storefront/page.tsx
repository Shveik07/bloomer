import StorefrontTable from '@/components/storefront/Storefront';
import AddProduct from '@/components/storefront/AddProduct';
import ShopSelector from '@/components/shop/ShopSelector';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package, TrendingUp, AlertCircle, DollarSign, ShoppingBag } from 'lucide-react';
import db from '@/lib/prisma';
import { getCurrentUser } from '@/actions/getCurrentUser';
import { cookies } from 'next/headers';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export interface Product {
  id: number;
  name: string;
  retailPrice: number;
  costPrice: number;
  quantity: number;
  lowInventoryAlert?: number;
  description: string | null;
  category: string;
  updatedAt: string;
  createdAt: string;
}

async function getProducts(): Promise<{
  products: Product[];
  noShop: boolean;
  noUser?: boolean;
}> {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return { products: [], noShop: true, noUser: true };
    }

    const cookieStore = await cookies();
    const activeShopId = cookieStore.get('activeShopId')?.value;

    let shop;
    if (activeShopId) {
      shop = await db.shop.findFirst({
        where: {
          id: Number(activeShopId),
          userId: user.id
        }
      });
    }

    if (!shop) {
      shop = await db.shop.findFirst({
        where: {
          userId: user.id
        }
      });
    }

    if (!shop) {
      return { products: [], noShop: true };
    }

    const products = await db.product.findMany({
      where: {
        shopId: shop.id
      },
      orderBy: { createdAt: 'desc' },
    });

    const formattedProducts = products.map(p => ({
      ...p,
      updatedAt: p.updatedAt.toISOString(),
      createdAt: p.createdAt.toISOString(),
      description: p.description || null,
      category: p.category || "General"
    }));

    return { products: formattedProducts, noShop: false };

  } catch (error) {
    console.error('Error fetching products:', error);
    return { products: [], noShop: true, noUser: true };
  }
}

function getStockStatus(quantity: number, threshold: number) {
  if (quantity === 0) return "out-of-stock" as const;
  if (quantity <= threshold) return "low-stock" as const;
  return "in-stock" as const;
}

function calculateStats(products: Product[]) {
  const totalProducts = products.length;
  const totalInventory = products.reduce((sum, p) => sum + p.quantity, 0);
  const totalValue = products.reduce((sum, p) => sum + (p.retailPrice * p.quantity), 0);
  const lowStock = products.filter(
    (p) => getStockStatus(p.quantity, p.lowInventoryAlert ?? 10) === "low-stock"
  ).length;
  const outOfStock = products.filter((p) => p.quantity === 0).length;
  return { totalProducts, totalInventory, totalValue, lowStock, outOfStock };
}

export default async function StorefrontPage() {
  const { products, noShop, noUser } = await getProducts();
  const stats = calculateStats(products);

  // Session invalid or user not found
  if (noUser) {
    return (
      <div className="flex min-h-screen">
        <main className="flex-1 p-6">
          <Card className="max-w-2xl mx-auto mt-12">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                <Package className="h-6 w-6 text-muted-foreground" />
              </div>
              <CardTitle className="text-2xl">Требуется вход</CardTitle>
              <CardDescription>
                Пожалуйста, войдите, чтобы просматривать и управлять вашим инвентарем.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <a
                href="/sign-in"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
              >
                Войти
              </a>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  if (noShop) {
    return (
      <main className="space-y-4 sm:space-y-6 w-full max-w-full overflow-x-hidden">
        <div className="flex items-center justify-center min-h-[60vh]">
          <Card className="max-w-md w-full">
            <CardHeader className="text-center">
              <div className="mx-auto mb-2 rounded-xl p-3 bg-muted w-fit">
                <Package className="h-6 w-6 text-muted-foreground" />
              </div>
              <CardTitle className="text-xl">Магазин не найден</CardTitle>
              <CardDescription>
                Вам нужно создать магазин, прежде чем вы сможете добавлять товары в ваш инвентарь.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button asChild>
                <Link href="/shop/create">Создать магазин</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  const statCards = [
    {
      title: "Всего товаров",
      value: stats.totalProducts,
      subtitle: "Активные товары",
      icon: Package,
    },
    {
      title: "Общий инвентарь",
      value: stats.totalInventory.toLocaleString(),
      subtitle: "Товаров в наличии",
      icon: TrendingUp,
    },
    {
      title: "Стоимость инвентаря",
      value: `${stats.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      subtitle: "Общая розничная стоимость",
      icon: DollarSign,
    },
    {
      title: "Предупреждения о запасах",
      value: stats.lowStock + stats.outOfStock,
      subtitle:
        stats.lowStock === 0 && stats.outOfStock === 0
          ? "Все в наличии"
          : [
              stats.lowStock > 0 ? `${stats.lowStock} заканчивается` : "",
              stats.outOfStock > 0 ? `${stats.outOfStock} нет в наличии` : "",
            ]
              .filter(Boolean)
              .join(", "),
      icon: AlertCircle,
    },
  ];

  return (
    <main className="space-y-4 sm:space-y-6 w-full max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Витрина</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Управление товарами и инвентарем вашего магазина
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ShopSelector />
          <AddProduct />
        </div>
      </div>

      {/* Metric Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 w-full">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="rounded-2xl border shadow-sm h-44 p-4 bg-card border-border min-w-0 w-full"
            >
              <div className="flex items-start justify-between">
                <div className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </div>
                <div className="rounded-xl p-2 bg-muted">
                  <Icon className="w-5 h-5 text-muted-foreground" />
                </div>
              </div>
              <div className="mt-3 text-2xl font-semibold tabular-nums tracking-tight text-foreground">
                {stat.value}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                {stat.subtitle}
              </p>
            </div>
          );
        })}
      </section>

      {/* Low Stock Alert */}
      {(stats.lowStock > 0 || stats.outOfStock > 0) && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-800/30 bg-amber-50/50 dark:bg-amber-950/20 px-4 py-3 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
          <p className="text-sm text-amber-800 dark:text-amber-300">
            {stats.outOfStock > 0 && (
              <>У вас есть <span className="font-semibold">{stats.outOfStock}</span> товар{stats.outOfStock > 1 ? 'а' : ''}, которых нет в наличии. </>
            )}
            {stats.lowStock > 0 && (
              <>У вас есть <span className="font-semibold">{stats.lowStock}</span> товар{stats.lowStock > 1 ? 'а' : ''} с низким запасом. </>
            )}
            Рассмотрите возможность скорого пополнения запасов.
          </p>
        </div>
      )}

      {/* Products Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-xl p-2 bg-muted">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <CardTitle>Товары</CardTitle>
                <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset bg-muted text-muted-foreground ring-border">
                  {products.length}
                </span>
              </div>
              <CardDescription>
                Управление инвентарем и отслеживание запасов
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-2 sm:px-6">
          <StorefrontTable products={products} />
        </CardContent>
      </Card>
    </main>
  );
}
