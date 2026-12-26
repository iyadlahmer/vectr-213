export interface WilayaRate {
  code: string;
  nameLat: string;
  nameAr: string;
  stopDeskDzd: number;
  homeDeliveryDzd: number;
  etaHours: string;
}

export const WILAYAS_58: WilayaRate[] = [
  { code: '01', nameLat: 'Adrar', nameAr: 'أدرار', stopDeskDzd: 700, homeDeliveryDzd: 1050, etaHours: '48–72H' },
  { code: '02', nameLat: 'Chlef', nameAr: 'الشلف', stopDeskDzd: 500, homeDeliveryDzd: 800, etaHours: '24–48H' },
  { code: '03', nameLat: 'Laghouat', nameAr: 'الأغواط', stopDeskDzd: 600, homeDeliveryDzd: 950, etaHours: '24–48H' },
  { code: '04', nameLat: 'Oum El Bouaghi', nameAr: 'أم البواقي', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '05', nameLat: 'Batna', nameAr: 'باتنة', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '06', nameLat: 'Béjaïa', nameAr: 'بجاية', stopDeskDzd: 500, homeDeliveryDzd: 800, etaHours: '24H' },
  { code: '07', nameLat: 'Biskra', nameAr: 'بسكرة', stopDeskDzd: 600, homeDeliveryDzd: 900, etaHours: '24–48H' },
  { code: '08', nameLat: 'Béchar', nameAr: 'بشار', stopDeskDzd: 700, homeDeliveryDzd: 1050, etaHours: '48–72H' },
  { code: '09', nameLat: 'Blida', nameAr: 'البليدة', stopDeskDzd: 450, homeDeliveryDzd: 700, etaHours: '24H' },
  { code: '10', nameLat: 'Bouira', nameAr: 'البويرة', stopDeskDzd: 500, homeDeliveryDzd: 800, etaHours: '24H' },
  { code: '11', nameLat: 'Tamanrasset', nameAr: 'تمنراست', stopDeskDzd: 750, homeDeliveryDzd: 1100, etaHours: '72H' },
  { code: '12', nameLat: 'Tébessa', nameAr: 'تبسة', stopDeskDzd: 600, homeDeliveryDzd: 900, etaHours: '24–48H' },
  { code: '13', nameLat: 'Tlemcen', nameAr: 'تلمسان', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '14', nameLat: 'Tiaret', nameAr: 'تيارت', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '15', nameLat: 'Tizi Ouzou', nameAr: 'تيزي وزو', stopDeskDzd: 500, homeDeliveryDzd: 750, etaHours: '24H' },
  { code: '16', nameLat: 'Alger', nameAr: 'الجزائر العاصمة', stopDeskDzd: 450, homeDeliveryDzd: 700, etaHours: '24H' },
  { code: '17', nameLat: 'Djelfa', nameAr: 'الجلفة', stopDeskDzd: 600, homeDeliveryDzd: 900, etaHours: '24–48H' },
  { code: '18', nameLat: 'Jijel', nameAr: 'جيجل', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '19', nameLat: 'Sétif', nameAr: 'سطيف', stopDeskDzd: 500, homeDeliveryDzd: 800, etaHours: '24H' },
  { code: '20', nameLat: 'Saïda', nameAr: 'سعيدة', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '21', nameLat: 'Skikda', nameAr: 'سكيكدة', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '22', nameLat: 'Sidi Bel Abbès', nameAr: 'سيدي بلعباس', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '23', nameLat: 'Annaba', nameAr: 'عنابة', stopDeskDzd: 500, homeDeliveryDzd: 800, etaHours: '24H' },
  { code: '24', nameLat: 'Guelma', nameAr: 'قالمة', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '25', nameLat: 'Constantine', nameAr: 'قسنطينة', stopDeskDzd: 500, homeDeliveryDzd: 800, etaHours: '24H' },
  { code: '26', nameLat: 'Médéa', nameAr: 'المدية', stopDeskDzd: 500, homeDeliveryDzd: 750, etaHours: '24H' },
  { code: '27', nameLat: 'Mostaganem', nameAr: 'مستغانم', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '28', nameLat: "M'Sila", nameAr: 'المسيلة', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '29', nameLat: 'Mascara', nameAr: 'معسكر', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '30', nameLat: 'Ouargla', nameAr: 'ورقلة', stopDeskDzd: 650, homeDeliveryDzd: 950, etaHours: '48H' },
  { code: '31', nameLat: 'Oran', nameAr: 'وهران', stopDeskDzd: 500, homeDeliveryDzd: 800, etaHours: '24H' },
  { code: '32', nameLat: 'El Bayadh', nameAr: 'البيض', stopDeskDzd: 650, homeDeliveryDzd: 950, etaHours: '48H' },
  { code: '33', nameLat: 'Illizi', nameAr: 'إليزي', stopDeskDzd: 750, homeDeliveryDzd: 1100, etaHours: '72H' },
  { code: '34', nameLat: 'Bordj Bou Arréridj', nameAr: 'برج بوعريريج', stopDeskDzd: 500, homeDeliveryDzd: 800, etaHours: '24H' },
  { code: '35', nameLat: 'Boumerdès', nameAr: 'بومرداس', stopDeskDzd: 450, homeDeliveryDzd: 700, etaHours: '24H' },
  { code: '36', nameLat: 'El Tarf', nameAr: 'الطارف', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '37', nameLat: 'Tindouf', nameAr: 'تندوف', stopDeskDzd: 750, homeDeliveryDzd: 1100, etaHours: '72H' },
  { code: '38', nameLat: 'Tissemsilt', nameAr: 'تيسمسيلت', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '39', nameLat: 'El Oued', nameAr: 'الوادي', stopDeskDzd: 650, homeDeliveryDzd: 950, etaHours: '48H' },
  { code: '40', nameLat: 'Khenchela', nameAr: 'خنشلة', stopDeskDzd: 600, homeDeliveryDzd: 900, etaHours: '24–48H' },
  { code: '41', nameLat: 'Souk Ahras', nameAr: 'سوق أهراس', stopDeskDzd: 600, homeDeliveryDzd: 900, etaHours: '24–48H' },
  { code: '42', nameLat: 'Tipaza', nameAr: 'تيبازة', stopDeskDzd: 450, homeDeliveryDzd: 700, etaHours: '24H' },
  { code: '43', nameLat: 'Mila', nameAr: 'ميلة', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '44', nameLat: 'Aïn Defla', nameAr: 'عين الدفلى', stopDeskDzd: 500, homeDeliveryDzd: 800, etaHours: '24H' },
  { code: '45', nameLat: 'Naâma', nameAr: 'النعامة', stopDeskDzd: 650, homeDeliveryDzd: 950, etaHours: '48H' },
  { code: '46', nameLat: 'Aïn Témouchent', nameAr: 'عين تموشنت', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '47', nameLat: 'Ghardaïa', nameAr: 'غرداية', stopDeskDzd: 650, homeDeliveryDzd: 950, etaHours: '48H' },
  { code: '48', nameLat: 'Relizane', nameAr: 'غليزان', stopDeskDzd: 550, homeDeliveryDzd: 850, etaHours: '24–48H' },
  { code: '49', nameLat: 'Timimoun', nameAr: 'تيميمون', stopDeskDzd: 700, homeDeliveryDzd: 1050, etaHours: '48–72H' },
  { code: '50', nameLat: 'Bordj Badji Mokhtar', nameAr: 'برج باجي مختار', stopDeskDzd: 750, homeDeliveryDzd: 1100, etaHours: '72H' },
  { code: '51', nameLat: 'Ouled Djellal', nameAr: 'أولاد جلال', stopDeskDzd: 600, homeDeliveryDzd: 950, etaHours: '48H' },
  { code: '52', nameLat: 'Béni Abbès', nameAr: 'بني عباس', stopDeskDzd: 700, homeDeliveryDzd: 1050, etaHours: '48–72H' },
  { code: '53', nameLat: 'In Salah', nameAr: 'عين صالح', stopDeskDzd: 750, homeDeliveryDzd: 1100, etaHours: '72H' },
  { code: '54', nameLat: 'In Guezzam', nameAr: 'عين قزام', stopDeskDzd: 750, homeDeliveryDzd: 1100, etaHours: '72H' },
  { code: '55', nameLat: 'Touggourt', nameAr: 'تقرت', stopDeskDzd: 650, homeDeliveryDzd: 950, etaHours: '48H' },
  { code: '56', nameLat: 'Djanet', nameAr: 'جانت', stopDeskDzd: 750, homeDeliveryDzd: 1100, etaHours: '72H' },
  { code: '57', nameLat: "El M'Ghair", nameAr: 'المغير', stopDeskDzd: 650, homeDeliveryDzd: 950, etaHours: '48H' },
  { code: '58', nameLat: 'El Meniaa', nameAr: 'المنيعة', stopDeskDzd: 700, homeDeliveryDzd: 1050, etaHours: '48–72H' },
];

const WILAYA_MAP = new Map<string, WilayaRate>(WILAYAS_58.map((w) => [w.code, w]));

export function getWilayaByCode(code: string): WilayaRate {
  return WILAYA_MAP.get(code) ?? WILAYAS_58[15]; // defaults to 16 Alger
}
