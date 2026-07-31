import { NextResponse } from 'next/server';
import { checkServiceability } from '@/lib/shiprocket';

export async function POST(request: Request) {
  try {
    const { pincode, totalWeight = 0.5, isCod = false } = await request.json();

    if (!pincode || pincode.length < 6) {
      return NextResponse.json({ error: 'Valid PIN code is required' }, { status: 400 });
    }

    // Use a default pickup pincode if not provided in env
    const pickupPincode = process.env.SHIPROCKET_PICKUP_PINCODE || '110001';

    const serviceabilityData = await checkServiceability({
      pickup_postcode: pickupPincode,
      delivery_postcode: pincode,
      weight: totalWeight,
      cod: isCod ? 1 : 0,
    });

    if (serviceabilityData.status === 200 && serviceabilityData.data?.available_courier_companies?.length > 0) {
      // Sort companies by rate (cheapest first)
      const sortedCouriers = serviceabilityData.data.available_courier_companies.sort((a: any, b: any) => a.rate - b.rate);
      
      return NextResponse.json({
        success: true,
        options: sortedCouriers.map((c: any) => ({
          id: c.courier_company_id,
          name: c.courier_name,
          rate: c.rate,
          estimatedDays: c.estimated_delivery_days,
        }))
      });
    }

    return NextResponse.json({ error: 'Delivery not available for this PIN code' }, { status: 400 });
    
  } catch (error: any) {
    console.error('Shipping Rates API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch shipping rates', details: error.message }, { status: 500 });
  }
}
