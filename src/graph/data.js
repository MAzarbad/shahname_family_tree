export const elements = [

  { data: { id: 'gayomart', label: 'گیومرت', generation: 1, note: 'اولین پادشاه' } },



  { data: { id: 'khazarvan', label: 'خزوران دیو', generation: 2 } },

  { data: { id: 'siamak', label: 'سیامک', generation: 2, note: 'پسر گیومرت که توسط دیوها کشته شد' } },
  { data: { source: 'gayomart', target: 'siamak' } },
  { data: { source: 'khazarvan', target: 'siamak', relation: 'killing' } },


  { data: { id: 'huoshang', label: 'هوشنگ', generation: 3, note: 'پادشاه دوم' } },
  { data: { source: 'siamak', target: 'huoshang' } },
  { data: { source: 'gayomart', target: 'huoshang', relation: 'taking_crown' } },


  { data: { id: 'tahmoret', label: 'طهمورت', generation: 4, note: 'پادشاه سوم: طهمورت دیو بند' } },
  { data: { source: 'huoshang', target: 'tahmoret' } },
  { data: { source: 'huoshang', target: 'tahmoret', relation: 'taking_crown' } },

  { data: { id: 'jamshid', label: 'جمشید', generation: 5, note: 'پادشاه چهارم' } },
  { data: { source: 'tahmoret', target: 'jamshid' } },
  { data: { source: 'tahmoret', target: 'jamshid', relation: 'taking_crown' } },
  { data: { id: 'shahnaz', label: 'شهناز', generation: 7 } },
  { data: { id: 'arnavaz', label: 'ارنواز', generation: 7 } },
  { data: { source: 'tahmoret', target: 'shahnaz' } },
  { data: { source: 'tahmoret', target: 'arnavaz' } },

  { data: { id: 'mardas', label: 'مرداس', generation: 4 } },
  { data: { id: 'zahak', label: 'ضحاک', generation: 5, note: 'پادشاه پنجم: ضحاک مار دوش' } },
  { data: { source: 'mardas', target: 'zahak' } },


  { data: { source: 'zahak', target: 'jamshid', relation: 'killing', label: '🔪 killing', note: 'ضحاک kills جمشید' } },
  { data: { source: 'jamshid', target: 'zahak', relation: 'taking_crown', label: '👑 takes crown', note: 'ضحاک takes crown from جمشید' } },

  { data: { id: 'abtin', label: 'آبتین', generation: 6 } },
  { data: { id: 'faranak', label: 'فرانک', generation: 6 } },
  { data: { id: 'marriage2', type: 'marriage' } },
  { data: { source: 'abtin', target: 'marriage2' } },
  { data: { source: 'faranak', target: 'marriage2' } },

  { data: { id: 'fereidon', label: 'فریدون', generation: 7 } },
  { data: { id: 'katayon', label: 'کتایون', generation: 7 } },
  { data: { id: 'barmaye', label: 'برمایه', generation: 7 } },
  { data: { source: 'zahak', target: 'fereidon', relation: 'taking_crown' } },

  { data: { source: 'marriage2', target: 'fereidon' } },
  { data: { source: 'marriage2', target: 'katayon' } },
  { data: { source: 'marriage2', target: 'barmaye' } },
  { data: { id: 'marriage3', type: 'marriage' } },
  { data: { source: 'fereidon', target: 'marriage3' } },
  { data: { source: 'shahnaz', target: 'marriage3' } },
  { data: { id: 'marriage4', type: 'marriage' } },
  { data: { source: 'fereidon', target: 'marriage4' } },
  { data: { source: 'arnavaz', target: 'marriage4' } },


  { data: { id: 'kave', label: 'کاوه', generation: 7 } },
  { data: { id: 'armayel', label: 'ارمایل', generation: 7 } },
  { data: { id: 'garmayel', label: 'گرمایل', generation: 7 } },
  { data: { id: 'zirak', label: 'زیرک', generation: 7 } },

  { data: { id: 'iraj', label: 'ایرج', generation: 8 } },

  { data: { source: 'marriage4', target: 'iraj' } },

  { data: { id: 'salm', label: 'سلم', generation: 8 } },
  { data: { id: 'tur', label: 'تور', generation: 8 } },
  { data: { source: 'marriage3', target: 'salm' } },
  { data: { source: 'marriage3', target: 'tur' } },

  { data: { source: 'tur', target: 'iraj', relation: 'killing' } },

];
