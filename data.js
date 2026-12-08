/* ============================================================
 * 数据层：魔兽无限服（WoW: Forever）盗贼时间轴 v2
 *
 * 数据来源：foreverchanges.pro（2026-12-07 抓取，客户端 1.60.1.71309）
 *   - 技能：/zh-cn/spellbook/rogue —— Forever 客户端 1.60.1.71139 导出
 *   - 天赋：/zh-cn/talents/rogue —— 与经典旧世 1.15.9 客户端逐项比对
 *   （此前使用的 wowforevertools.com 停留在 1.60.1.70450，数值已过时）
 * 图标 CDN：https://render.worldofwarcraft.com/us/icons/56/<icon>.jpg
 *
 * 属性公式（Classic 1.12，近似）：
 *   近战 AP = 力量 + 敏捷 + 2×等级 − 20；14 AP = 1 DPS
 *   暴击% = 敏捷 / (0.4833 × 等级)（60 级 29 敏捷 ≈ 1%）
 *   闪避% = 敏捷 / (0.2417 × 等率)（60 级 14.5 敏捷 ≈ 1%）
 *   物理减免 = 护甲 / (护甲 + 400 + 85×攻击者等级)，上限 75%
 * ============================================================ */

const DATA = JSON.parse(`{"source":"foreverchanges.pro（Forever 客户端 1.60.1.71309 导出，2026-12-07 比对经典旧世 1.15.9）","spells":[{"id":"rogue-eviscerate","name":"刺骨","en":"Eviscerate","icon":"ability_rogue_eviscerate","level":1,"status":"changed","tab":"奇袭","talentOnly":false,"ranks":[{"rank":1,"level":1,"cost":"35能量","costNum":35,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，根据连击点数造成伤害，伤害受攻击强度加成：\\n1点：7-11点伤害\\n2点：13-17点伤害\\n3点：19-23点伤害\\n4点：25-29点伤害\\n5点：31-35点伤害\\n\\n需要近战武器","spellId":2098},{"rank":2,"level":8,"cost":"35能量","costNum":35,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，根据连击点数造成伤害，伤害受攻击强度加成：\\n1点：15-25点伤害\\n2点：27-37点伤害\\n3点：39-49点伤害\\n4点：51-61点伤害\\n5点：63-73点伤害\\n\\n需要近战武器","spellId":6760},{"rank":3,"level":16,"cost":"35能量","costNum":35,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，根据连击点数造成伤害，伤害受攻击强度加成：\\n1点：27-43点伤害\\n2点：48-64点伤害\\n3点：69-85点伤害\\n4点：90-106点伤害\\n5点：111-127点伤害\\n\\n需要近战武器","spellId":6761},{"rank":4,"level":24,"cost":"35能量","costNum":35,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，根据连击点数造成伤害，伤害受攻击强度加成：\\n1点：45-67点伤害\\n2点：79-101点伤害\\n3点：113-135点伤害\\n4点：147-169点伤害\\n5点：181-203点伤害\\n\\n需要近战武器","spellId":6762},{"rank":5,"level":32,"cost":"35能量","costNum":35,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，根据连击点数造成伤害，伤害受攻击强度加成：\\n1点：66-100点伤害\\n2点：116-150点伤害\\n3点：166-200点伤害\\n4点：216-250点伤害\\n5点：266-300点伤害\\n\\n需要近战武器","spellId":8623},{"rank":6,"level":40,"cost":"35能量","costNum":35,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，根据连击点数造成伤害，伤害受攻击强度加成：\\n1点：103-153点伤害\\n2点：182-232点伤害\\n3点：261-311点伤害\\n4点：340-390点伤害\\n5点：419-469点伤害\\n\\n需要近战武器","spellId":8624},{"rank":7,"level":48,"cost":"35能量","costNum":35,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，根据连击点数造成伤害，伤害受攻击强度加成：\\n1点：160-234点伤害\\n2点：282-356点伤害\\n3点：404-478点伤害\\n4点：526-600点伤害\\n5点：648-722点伤害\\n\\n需要近战武器","spellId":11299},{"rank":8,"level":56,"cost":"35能量","costNum":35,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，根据连击点数造成伤害，伤害受攻击强度加成：\\n1点：222-328点伤害\\n2点：390-496点伤害\\n3点：558-664点伤害\\n4点：726-832点伤害\\n5点：894-1000点伤害\\n\\n需要近战武器","spellId":11300},{"rank":9,"level":60,"cost":"35能量","costNum":35,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，根据连击点数造成伤害，伤害受攻击强度加成：\\n1点：249-369点伤害\\n2点：438-558点伤害\\n3点：627-747点伤害\\n4点：816-936点伤害\\n5点：1005-1125点伤害\\n\\n需要近战武器","spellId":31016}]},{"id":"rogue-slice-and-dice","name":"切割","en":"Slice and Dice","icon":"ability_rogue_slicedice","level":10,"status":"same","tab":"奇袭","talentOnly":false,"ranks":[{"rank":1,"level":10,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，使近战攻击速度提高20%。根据连击点数的数量决定效果持续时间：\\n1点：9秒\\n2点：12秒\\n3点：15秒\\n4点：18秒\\n5点：21秒","spellId":5171},{"rank":2,"level":42,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，使近战攻击速度提高30%。根据连击点数的数量决定效果持续时间：\\n1点：9秒\\n2点：12秒\\n3点：15秒\\n4点：18秒\\n5点：21秒","spellId":6774}]},{"id":"rogue-expose-armor","name":"破甲","en":"Expose Armor","icon":"ability_warrior_riposte","level":14,"status":"changed","tab":"奇袭","talentOnly":false,"ranks":[{"rank":1,"level":14,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，降低目标的护甲值，效果持续30秒。根据连击点数决定降低目标护甲值的效果：\\n1点：90护甲\\n2点：180护甲\\n3点：270护甲\\n4点：360护甲\\n5点：450护甲\\n\\n需要近战武器","spellId":8647},{"rank":2,"level":26,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，降低目标的护甲值，效果持续30秒。根据连击点数决定降低目标护甲值的效果：\\n1点：180护甲\\n2点：360护甲\\n3点：540护甲\\n4点：720护甲\\n5点：900护甲\\n\\n需要近战武器","spellId":8649},{"rank":3,"level":36,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，降低目标的护甲值，效果持续30秒。根据连击点数决定降低目标护甲值的效果：\\n1点：270护甲\\n2点：540护甲\\n3点：810护甲\\n4点：1080护甲\\n5点：1350护甲\\n\\n需要近战武器","spellId":8650},{"rank":4,"level":46,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，降低目标的护甲值，效果持续30秒。根据连击点数决定降低目标护甲值的效果：\\n1点：360护甲\\n2点：720护甲\\n3点：1080护甲\\n4点：1440护甲\\n5点：1800护甲\\n\\n需要近战武器","spellId":11197},{"rank":5,"level":56,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，降低目标的护甲值，效果持续30秒。根据连击点数决定降低目标护甲值的效果：\\n1点：450护甲\\n2点：900护甲\\n3点：1350护甲\\n4点：1800护甲\\n5点：2250护甲\\n\\n需要近战武器","spellId":11198}]},{"id":"rogue-garrote","name":"绞喉","en":"Garrote","icon":"ability_rogue_garrote","level":14,"status":"changed","tab":"奇袭","talentOnly":false,"ranks":[{"rank":1,"level":14,"cost":"50能量","costNum":50,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"猛勒敌人的脖子，在18秒内对其造成总计168点伤害，该伤害会受到攻击强度的加成影响。必须在潜行状态下从目标背后发动。奖励1个连击点数。\\n\\n需要潜行","spellId":703},{"rank":2,"level":22,"cost":"50能量","costNum":50,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"猛勒敌人的脖子，在18秒内对其造成总计240点伤害，该伤害会受到攻击强度的加成影响。必须在潜行状态下从目标背后发动。奖励1个连击点数。\\n\\n需要潜行","spellId":8631},{"rank":3,"level":30,"cost":"50能量","costNum":50,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"猛勒敌人的脖子，在18秒内对其造成总计330点伤害，该伤害会受到攻击强度的加成影响。必须在潜行状态下从目标背后发动。奖励1个连击点数。\\n\\n需要潜行","spellId":8632},{"rank":4,"level":38,"cost":"50能量","costNum":50,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"猛勒敌人的脖子，在18秒内对其造成总计420点伤害，该伤害会受到攻击强度的加成影响。必须在潜行状态下从目标背后发动。奖励1个连击点数。\\n\\n需要潜行","spellId":8633},{"rank":5,"level":46,"cost":"50能量","costNum":50,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"猛勒敌人的脖子，在18秒内对其造成总计522点伤害，该伤害会受到攻击强度的加成影响。必须在潜行状态下从目标背后发动。奖励1个连击点数。\\n\\n需要潜行","spellId":11289},{"rank":6,"level":54,"cost":"50能量","costNum":50,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"猛勒敌人的脖子，在18秒内对其造成总计654点伤害，该伤害会受到攻击强度的加成影响。必须在潜行状态下从目标背后发动。奖励1个连击点数。\\n\\n需要潜行","spellId":11290}]},{"id":"rogue-ambush","name":"伏击","en":"Ambush","icon":"ability_rogue_ambush","level":18,"status":"same","tab":"奇袭","talentOnly":false,"ranks":[{"rank":1,"level":18,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"伏击目标，对其造成250%的武器伤害再加上70点额外伤害。必须在潜行状态下从目标背后发动。奖励1个连击点数。\\n\\n需要匕首\\n需要潜行","spellId":8676},{"rank":2,"level":26,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"伏击目标，对其造成250%的武器伤害再加上100点额外伤害。必须在潜行状态下从目标背后发动。奖励1个连击点数。\\n\\n需要匕首\\n需要潜行","spellId":8724},{"rank":3,"level":34,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"伏击目标，对其造成250%的武器伤害再加上125点额外伤害。必须在潜行状态下从目标背后发动。奖励1个连击点数。\\n\\n需要匕首\\n需要潜行","spellId":8725},{"rank":4,"level":42,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"伏击目标，对其造成250%的武器伤害再加上185点额外伤害。必须在潜行状态下从目标背后发动。奖励1个连击点数。\\n\\n需要匕首\\n需要潜行","spellId":11267},{"rank":5,"level":50,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"伏击目标，对其造成250%的武器伤害再加上230点额外伤害。必须在潜行状态下从目标背后发动。奖励1个连击点数。\\n\\n需要匕首\\n需要潜行","spellId":11268},{"rank":6,"level":58,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"伏击目标，对其造成250%的武器伤害再加上290点额外伤害。必须在潜行状态下从目标背后发动。奖励1个连击点数。\\n\\n需要匕首\\n需要潜行","spellId":11269}]},{"id":"rogue-rupture","name":"割裂","en":"Rupture","icon":"ability_rogue_rupture","level":20,"status":"changed","tab":"奇袭","talentOnly":false,"ranks":[{"rank":1,"level":20,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，造成持续伤害，伤害受攻击强度加成。每个连击点数可延长持续时间：\\n1点：30点伤害，持续8秒\\n2点：44点伤害，持续10秒\\n3点：61点伤害，持续12秒\\n4点：81点伤害，持续14秒\\n5点：104点伤害，持续16秒\\n\\n需要近战武器","spellId":1943},{"rank":2,"level":28,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，造成持续伤害，伤害受攻击强度加成。每个连击点数可延长持续时间：\\n1点：40点伤害，持续8秒\\n2点：61点伤害，持续10秒\\n3点：86点伤害，持续12秒\\n4点：115点伤害，持续14秒\\n5点：148点伤害，持续16秒\\n\\n需要近战武器","spellId":8639},{"rank":3,"level":36,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，造成持续伤害，伤害受攻击强度加成。每个连击点数可延长持续时间：\\n1点：63点伤害，持续8秒\\n2点：93点伤害，持续10秒\\n3点：128点伤害，持续12秒\\n4点：169点伤害，持续14秒\\n5点：216点伤害，持续16秒\\n\\n需要近战武器","spellId":8640},{"rank":4,"level":44,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，造成持续伤害，伤害受攻击强度加成。每个连击点数可延长持续时间：\\n1点：90点伤害，持续8秒\\n2点：130点伤害，持续10秒\\n3点：177点伤害，持续12秒\\n4点：231点伤害，持续14秒\\n5点：292点伤害，持续16秒\\n\\n需要近战武器","spellId":11273},{"rank":5,"level":52,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，造成持续伤害，伤害受攻击强度加成。每个连击点数可延长持续时间：\\n1点：124点伤害，持续8秒\\n2点：179点伤害，持续10秒\\n3点：244点伤害，持续12秒\\n4点：319点伤害，持续14秒\\n5点：404点伤害，持续16秒\\n\\n需要近战武器","spellId":11274},{"rank":6,"level":60,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"终结技，造成持续伤害，伤害受攻击强度加成。每个连击点数可延长持续时间：\\n1点：186点伤害，持续8秒\\n2点：261点伤害，持续10秒\\n3点：346点伤害，持续12秒\\n4点：443点伤害，持续14秒\\n5点：551点伤害，持续16秒\\n\\n需要近战武器","spellId":11275}]},{"id":"rogue-cheap-shot","name":"偷袭","en":"Cheap Shot","icon":"ability_cheapshot","level":26,"status":"same","tab":"奇袭","talentOnly":false,"ranks":[{"rank":null,"level":26,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"使目标昏迷4秒，必须在潜行状态下使用。奖励2点连击点数。\\n\\n需要近战武器\\n需要潜行","spellId":1833}]},{"id":"rogue-kidney-shot","name":"肾击","en":"Kidney Shot","icon":"ability_rogue_kidneyshot","level":30,"status":"same","tab":"奇袭","talentOnly":false,"ranks":[{"rank":1,"level":30,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":"20秒冷却时间","cooldownSec":20,"text":"终结技，使目标昏迷。根据连击点数的数量决定效果持续时间：\\n1点：1秒\\n2点：2秒\\n3点：3秒\\n4点：4秒\\n5点：5秒\\n\\n需要近战武器","spellId":408},{"rank":2,"level":50,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":"20秒冷却时间","cooldownSec":20,"text":"终结技，使目标昏迷。根据连击点数的数量决定效果持续时间：\\n1点：2秒\\n2点：3秒\\n3点：4秒\\n4点：5秒\\n5点：6秒\\n\\n需要近战武器","spellId":8643}]},{"id":"rogue-mutilate","name":"毁伤","en":"Mutilate","icon":"ability_rogue_deadlybrew","level":40,"status":"talent","tab":"奇袭","talentOnly":false,"ranks":[{"rank":1,"level":40,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"立即用两把武器攻击，每把武器造成100%武器伤害，外加44点伤害。对中毒目标造成的伤害提高50%。奖励2个连击点。\\n\\n需要匕首","spellId":399956},{"rank":2,"level":50,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"同时用两把武器攻击目标，造成100%的武器伤害，另外每把武器所造成的伤害都提高63点。如果目标处于中毒状态，则对其造成的伤害提高50%。奖励2个连击点数。\\n\\n需要匕首","spellId":1241582},{"rank":3,"level":60,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"同时用两把武器攻击目标，造成100%的武器伤害，另外每把武器所造成的伤害都提高88点。如果目标处于中毒状态，则对其造成的伤害提高50%。奖励2个连击点数。\\n\\n需要匕首","spellId":1241584}]},{"id":"calc-rogue-assassination-cold-blood","name":"冷血","en":"Cold Blood","icon":"spell_ice_lament","level":null,"status":"talent","tab":"奇袭","talentOnly":true,"ranks":[{"rank":null,"level":null,"cost":null,"costNum":0,"cast":"瞬发","cooldown":"3分钟冷却时间","cooldownSec":180,"text":"激活后，使你的下一次邪恶攻击、背刺、伏击、刺骨或毁伤的爆击几率提高100%。","spellId":14177}]},{"id":"rogue-sinister-strike","name":"邪恶攻击","en":"Sinister Strike","icon":"spell_shadow_ritualofsacrifice","level":1,"status":"same","tab":"战斗","talentOnly":false,"ranks":[{"rank":1,"level":1,"cost":"45能量","costNum":45,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"对目标造成普通武器伤害再加上3点额外伤害，奖励1个连击点数。\\n\\n需要近战武器","spellId":1752},{"rank":2,"level":6,"cost":"45能量","costNum":45,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"对目标造成普通武器伤害再加上6点额外伤害，奖励1个连击点数。\\n\\n需要近战武器","spellId":1757},{"rank":3,"level":14,"cost":"45能量","costNum":45,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"对目标造成普通武器伤害再加上10点额外伤害，奖励1个连击点数。\\n\\n需要近战武器","spellId":1758},{"rank":4,"level":22,"cost":"45能量","costNum":45,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"对目标造成普通武器伤害再加上15点额外伤害，奖励1个连击点数。\\n\\n需要近战武器","spellId":1759},{"rank":5,"level":30,"cost":"45能量","costNum":45,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"对目标造成普通武器伤害再加上22点额外伤害，奖励1个连击点数。\\n\\n需要近战武器","spellId":1760},{"rank":6,"level":38,"cost":"45能量","costNum":45,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"对目标造成普通武器伤害再加上33点额外伤害，奖励1个连击点数。\\n\\n需要近战武器","spellId":8621},{"rank":7,"level":46,"cost":"45能量","costNum":45,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"对目标造成普通武器伤害再加上52点额外伤害，奖励1个连击点数。\\n\\n需要近战武器","spellId":11293},{"rank":8,"level":54,"cost":"45能量","costNum":45,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"对目标造成普通武器伤害再加上68点额外伤害，奖励1个连击点数。\\n\\n需要近战武器","spellId":11294}]},{"id":"rogue-backstab","name":"背刺","en":"Backstab","icon":"ability_backstab","level":4,"status":"same","tab":"战斗","talentOnly":false,"ranks":[{"rank":1,"level":4,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"背刺目标，对其造成150%的武器伤害外加10点伤害，必须在目标背后发动，你的主手中必须有一把匕首。奖励1个连击点数。\\n\\n需要匕首","spellId":53},{"rank":2,"level":12,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"背刺目标，对其造成150%的武器伤害外加20点伤害，必须在目标背后发动，你的主手中必须有一把匕首。奖励1个连击点数。\\n\\n需要匕首","spellId":2589},{"rank":3,"level":20,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"背刺目标，对其造成150%的武器伤害外加32点伤害，必须在目标背后发动，你的主手中必须有一把匕首。奖励1个连击点数。\\n\\n需要匕首","spellId":2590},{"rank":4,"level":28,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"背刺目标，对其造成150%的武器伤害外加46点伤害，必须在目标背后发动，你的主手中必须有一把匕首。奖励1个连击点数。\\n\\n需要匕首","spellId":2591},{"rank":5,"level":36,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"背刺目标，对其造成150%的武器伤害外加60点伤害，必须在目标背后发动，你的主手中必须有一把匕首。奖励1个连击点数。\\n\\n需要匕首","spellId":8721},{"rank":6,"level":44,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"背刺目标，对其造成150%的武器伤害外加90点伤害，必须在目标背后发动，你的主手中必须有一把匕首。奖励1个连击点数。\\n\\n需要匕首","spellId":11279},{"rank":7,"level":52,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"背刺目标，对其造成150%的武器伤害外加110点伤害，必须在目标背后发动，你的主手中必须有一把匕首。奖励1个连击点数。\\n\\n需要匕首","spellId":11280},{"rank":8,"level":60,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"背刺目标，对其造成150%的武器伤害外加140点伤害，必须在目标背后发动，你的主手中必须有一把匕首。奖励1个连击点数。\\n\\n需要匕首","spellId":11281},{"rank":9,"level":60,"cost":"60能量","costNum":60,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"背刺目标，对其造成150%的武器伤害外加150点伤害，必须在目标背后发动，你的主手中必须有一把匕首。奖励1个连击点数。\\n\\n需要匕首","spellId":25300}]},{"id":"rogue-gouge","name":"凿击","en":"Gouge","icon":"ability_gouge","level":6,"status":"changed","tab":"战斗","talentOnly":false,"ranks":[{"rank":1,"level":6,"cost":"45能量","costNum":45,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"对目标造成10点伤害，停止你的攻击，并使目标瘫痪4秒。目标必须面对你。受到任何伤害都会打破该效果。奖励1个连击点数。\\n\\n需要近战武器","spellId":1776},{"rank":2,"level":18,"cost":"45能量","costNum":45,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"对目标造成20点伤害，停止你的攻击，并使目标瘫痪4秒。目标必须面对你。受到任何伤害都会打破该效果。奖励1个连击点数。\\n\\n需要近战武器","spellId":1777},{"rank":3,"level":32,"cost":"45能量","costNum":45,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"对目标造成32点伤害，停止你的攻击，并使目标瘫痪4秒。目标必须面对你。受到任何伤害都会打破该效果。奖励1个连击点数。\\n\\n需要近战武器","spellId":8629},{"rank":4,"level":46,"cost":"45能量","costNum":45,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"对目标造成55点伤害，停止你的攻击，并使目标瘫痪4秒。目标必须面对你。受到任何伤害都会打破该效果。奖励1个连击点数。\\n\\n需要近战武器","spellId":11285},{"rank":5,"level":60,"cost":"45能量","costNum":45,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"对目标造成75点伤害，停止你的攻击，并使目标瘫痪4秒。目标必须面对你。受到任何伤害都会打破该效果。奖励1个连击点数。\\n\\n需要近战武器","spellId":11286}]},{"id":"rogue-evasion","name":"闪避","en":"Evasion","icon":"spell_shadow_shadowward","level":8,"status":"same","tab":"战斗","talentOnly":false,"ranks":[{"rank":null,"level":8,"cost":null,"costNum":0,"cast":"瞬发","cooldown":"5分钟冷却时间","cooldownSec":300,"text":"使潜行者的躲闪几率提高50%，持续15秒。","spellId":5277}]},{"id":"rogue-sprint","name":"疾跑","en":"Sprint","icon":"ability_rogue_sprint","level":10,"status":"same","tab":"战斗","talentOnly":false,"ranks":[{"rank":1,"level":10,"cost":null,"costNum":0,"cast":"瞬发","cooldown":"5分钟冷却时间","cooldownSec":300,"text":"使潜行者的移动速度提高50%，持续15秒。不会取消潜行状态。","spellId":2983},{"rank":2,"level":34,"cost":null,"costNum":0,"cast":"瞬发","cooldown":"5分钟冷却时间","cooldownSec":300,"text":"使潜行者的移动速度提高60%，持续15秒。不会取消潜行状态。","spellId":8696},{"rank":3,"level":58,"cost":null,"costNum":0,"cast":"瞬发","cooldown":"5分钟冷却时间","cooldownSec":300,"text":"使潜行者的移动速度提高70%，持续15秒。不会取消潜行状态。","spellId":11305}]},{"id":"rogue-kick","name":"脚踢","en":"Kick","icon":"ability_kick","level":12,"status":"same","tab":"战斗","talentOnly":false,"ranks":[{"rank":1,"level":12,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"用脚快速踢敌人，对其造成15点伤害，打断其正在施放的法术，并使其在5秒内无法施放任何该系的法术。","spellId":1766},{"rank":2,"level":26,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"用脚快速踢敌人，对其造成30点伤害，打断其正在施放的法术，并使其在5秒内无法施放任何该系的法术。","spellId":1767},{"rank":3,"level":42,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"用脚快速踢敌人，对其造成45点伤害，打断其正在施放的法术，并使其在5秒内无法施放任何该系的法术。","spellId":1768},{"rank":4,"level":58,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"用脚快速踢敌人，对其造成80点伤害，打断其正在施放的法术，并使其在5秒内无法施放任何该系的法术。","spellId":1769}]},{"id":"rogue-feint","name":"佯攻","en":"Feint","icon":"ability_rogue_feint","level":16,"status":"same","tab":"战斗","talentOnly":false,"ranks":[{"rank":1,"level":16,"cost":"20能量","costNum":20,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"做出假动作，不会对敌人造成任何伤害，但可以少量降低你的威胁值，使敌人不会优先攻击你。","spellId":1966},{"rank":2,"level":28,"cost":"20能量","costNum":20,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"做出假动作，不会对敌人造成任何伤害，但可以中量降低你的威胁值，使敌人不会优先攻击你。","spellId":6768},{"rank":3,"level":40,"cost":"20能量","costNum":20,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"做出假动作，不会对敌人造成任何伤害，但可以大量降低你的威胁值，使敌人不会优先攻击你。","spellId":8637},{"rank":4,"level":52,"cost":"20能量","costNum":20,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"做出假动作，不会对敌人造成任何伤害，但可以大量降低你的威胁值，使敌人不会优先攻击你。","spellId":11303},{"rank":5,"level":60,"cost":"20能量","costNum":20,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"做出假动作，不会对敌人造成任何伤害，但可以大量降低你的威胁值，使敌人不会优先攻击你。","spellId":25302}]},{"id":"rogue-shank","name":"刺击","en":"Shank","icon":"ability_theblackarrow","level":24,"status":"new","tab":"战斗","talentOnly":false,"ranks":[{"rank":1,"level":24,"cost":"5能量","costNum":5,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"立即用副手武器攻击，造成50%武器伤害，并产生15点能量。刺击不会出现未命中。\\n\\n需要近战武器","spellId":1329283},{"rank":2,"level":44,"cost":"5能量","costNum":5,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"立即用副手武器攻击，造成50%武器伤害，并产生25点能量。刺击不会出现未命中。\\n\\n需要近战武器","spellId":1329549}]},{"id":"calc-rogue-combat-riposte","name":"还击","en":"Riposte","icon":"ability_warrior_challange","level":null,"status":"talent","tab":"战斗","talentOnly":true,"ranks":[{"rank":null,"level":null,"cost":"10能量","costNum":10,"cast":"瞬发","cooldown":"6秒冷却时间","cooldownSec":6,"text":"在招架了敌人的攻击之后可以使用的技能，对目标造成150%的武器伤害，并使其被缴械，持续6秒。","spellId":14251}]},{"id":"calc-rogue-combat-blade-flurry","name":"剑刃乱舞","en":"Blade Flurry","icon":"ability_warrior_punishingblow","level":null,"status":"talent","tab":"战斗","talentOnly":true,"ranks":[{"rank":null,"level":null,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":"2分钟冷却时间","cooldownSec":120,"text":"使你的近战攻击速度提高20%，并使你的近战攻击命中附近的一个额外对手。持续15秒。","spellId":13877}]},{"id":"calc-rogue-combat-adrenaline-rush","name":"冲动","en":"Adrenaline Rush","icon":"spell_shadow_shadowworddominate","level":null,"status":"talent","tab":"战斗","talentOnly":true,"ranks":[{"rank":null,"level":null,"cost":null,"costNum":0,"cast":"瞬发","cooldown":"5分钟冷却时间","cooldownSec":300,"text":"使你的能量值回复速度提高100%，持续15秒。","spellId":13750}]},{"id":"rogue-stealth","name":"潜行","en":"Stealth","icon":"ability_stealth","level":1,"status":"same","tab":"敏锐","talentOnly":false,"ranks":[{"rank":1,"level":1,"cost":null,"costNum":0,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"使潜行者进入潜行状态，但是移动速度降低50%，效果一直持续，直到取消。","spellId":1784},{"rank":2,"level":20,"cost":null,"costNum":0,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"使潜行者进入潜行状态，但是移动速度降低40%，效果一直持续，直到取消。","spellId":1785},{"rank":3,"level":40,"cost":null,"costNum":0,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"使潜行者进入潜行状态，但是移动速度降低35%，效果一直持续，直到取消。","spellId":1786},{"rank":4,"level":60,"cost":null,"costNum":0,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"使潜行者进入潜行状态，但是移动速度降低30%，效果一直持续，直到取消。","spellId":1787}]},{"id":"rogue-pick-pocket","name":"搜索","en":"Pick Pocket","icon":"inv_misc_bag_11","level":4,"status":"same","tab":"敏锐","talentOnly":false,"ranks":[{"rank":null,"level":4,"cost":null,"costNum":0,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"收集目标携带的物品。\\n\\n需要潜行","spellId":921}]},{"id":"rogue-sap","name":"闷棍","en":"Sap","icon":"ability_sap","level":10,"status":"changed","tab":"敏锐","talentOnly":false,"ranks":[{"rank":1,"level":10,"cost":"65能量","costNum":65,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"使目标瘫痪，最多持续25秒。只对未进入战斗状态的人型生物有效。受到任何伤害都会打破该效果。同一时间只能闷棍1个目标。不会取消潜行。\\n\\n需要近战武器\\n需要潜行","spellId":6770},{"rank":2,"level":28,"cost":"65能量","costNum":65,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"使目标瘫痪，最多持续35秒。只对未进入战斗状态的人型生物有效。受到任何伤害都会打破该效果。同一时间只能闷棍1个目标。不会取消潜行。\\n\\n需要近战武器\\n需要潜行","spellId":2070},{"rank":3,"level":48,"cost":"65能量","costNum":65,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"使目标瘫痪，最多持续45秒。只对未进入战斗状态的人型生物有效。受到任何伤害都会打破该效果。同一时间只能闷棍1个目标。不会取消潜行。\\n\\n需要近战武器\\n需要潜行","spellId":11297}]},{"id":"rogue-poised","name":"蓄势待发","en":"Poised","icon":"ability_rogue_fleetfooted","level":18,"status":"new","tab":"敏锐","talentOnly":false,"ranks":[{"rank":null,"level":18,"cost":null,"costNum":0,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"在非战斗状态下，若你的能量值已满，下一个技能的能量消耗降低10点。","spellId":1328825}]},{"id":"rogue-distract","name":"扰乱","en":"Distract","icon":"ability_rogue_distract","level":22,"status":"changed","tab":"敏锐","talentOnly":false,"ranks":[{"rank":null,"level":22,"cost":"30能量","costNum":30,"cast":"瞬发","cooldown":"30秒冷却时间","cooldownSec":30,"text":"投掷诱饵，吸引附近所有敌人的注意力，并使其潜行侦测降低，效果相当于低1级，持续10秒。不会取消潜行。","spellId":1725}]},{"id":"rogue-vanish","name":"消失","en":"Vanish","icon":"ability_vanish","level":22,"status":"same","tab":"敏锐","talentOnly":false,"ranks":[{"rank":1,"level":22,"cost":null,"costNum":0,"cast":"瞬发","cooldown":"5分钟冷却时间","cooldownSec":300,"text":"使潜行者从视野中消失，进入强化的潜行模式，持续10秒。同时解除一切移动限制效果。","spellId":1856},{"rank":2,"level":42,"cost":null,"costNum":0,"cast":"瞬发","cooldown":"5分钟冷却时间","cooldownSec":300,"text":"使潜行者从视野中消失，进入强化的潜行模式，持续10秒。同时解除一切移动限制效果。比消失（等级 1）更有效。","spellId":1857}]},{"id":"rogue-detect-traps","name":"侦测陷阱","en":"Detect Traps","icon":"ability_spy","level":24,"status":"same","tab":"敏锐","talentOnly":false,"ranks":[{"rank":null,"level":24,"cost":null,"costNum":0,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"极大提高侦测陷阱的能力。","spellId":2836}]},{"id":"rogue-disarm-trap","name":"解除陷阱","en":"Disarm Trap","icon":"spell_shadow_grimward","level":30,"status":"same","tab":"敏锐","talentOnly":false,"ranks":[{"rank":null,"level":30,"cost":null,"costNum":0,"cast":"2秒施法时间","cooldown":null,"cooldownSec":0,"text":"靠近陷阱以解除它。不要靠得太近，否则陷阱会被触发。","spellId":1842}]},{"id":"rogue-blind","name":"致盲","en":"Blind","icon":"spell_shadow_mindsteal","level":34,"status":"same","tab":"敏锐","talentOnly":false,"ranks":[{"rank":null,"level":34,"cost":"30能量","costNum":30,"cast":"瞬发","cooldown":"5分钟冷却时间","cooldownSec":300,"text":"使目标暂时失明并到处乱走，持续最多10秒。任何对其造成的伤害都会解除此效果。","spellId":2094}]},{"id":"rogue-death-mark","name":"死亡印记","en":"Death Mark","icon":"ability_creature_cursed_02","level":40,"status":"talent","tab":"敏锐","talentOnly":false,"ranks":[{"rank":1,"level":40,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"终结技，标记目标，每有一个连击点数，储存一部分你的攻击对该目标造成的伤害。绞喉和割裂伤害的储存比例翻倍。6秒后，对目标造成储存的伤害，但伤害不超过由攻击强度和爆击几率决定的上限：\\n1点：储存12%伤害，伤害上限为(247.5+攻击强度的6%)点。\\n2点：储存24%伤害，伤害上限为(400.5+攻击强度的12%)点。\\n3点：储存36%伤害，伤害上限为(553.5+攻击强度的18%)点。\\n4点：储存48%伤害，伤害上限为(706.5+攻击强度的24%)点。\\n5点：储存60%伤害，伤害上限为(859.5+攻击强度的30%)点。","spellId":1316709},{"rank":2,"level":48,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"终结技，标记目标，每有一个连击点数，储存一部分你的攻击对该目标造成的伤害。绞喉和割裂伤害的储存比例翻倍。6秒后，对目标造成储存的伤害，但伤害不超过由攻击强度和爆击几率决定的上限：\\n1点：储存12%伤害，伤害上限为(384+攻击强度的6%)点。\\n2点：储存24%伤害，伤害上限为(621+攻击强度的12%)点。\\n3点：储存36%伤害，伤害上限为(858+攻击强度的18%)点。\\n4点：储存48%伤害，伤害上限为(1095+攻击强度的24%)点。\\n5点：储存60%伤害，伤害上限为(1332+攻击强度的30%)点。","spellId":1325756},{"rank":3,"level":56,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"终结技，标记目标，每有一个连击点数，储存一部分你的攻击对该目标造成的伤害。绞喉和割裂伤害的储存比例翻倍。6秒后，对目标造成储存的伤害，但伤害不超过由攻击强度和爆击几率决定的上限：\\n1点：储存12%伤害，伤害上限为(532.5+攻击强度的6%)点。\\n2点：储存24%伤害，伤害上限为(858+攻击强度的12%)点。\\n3点：储存36%伤害，伤害上限为(1183.5+攻击强度的18%)点。\\n4点：储存48%伤害，伤害上限为(1509+攻击强度的24%)点。\\n5点：储存60%伤害，伤害上限为(1834.5+攻击强度的30%)点。","spellId":1325757},{"rank":4,"level":60,"cost":"25能量","costNum":25,"cast":"瞬发","cooldown":"10秒冷却时间","cooldownSec":10,"text":"终结技，标记目标，每有一个连击点数，储存一部分你的攻击对该目标造成的伤害。绞喉和割裂伤害的储存比例翻倍。6秒后，对目标造成储存的伤害，但伤害不超过由攻击强度和爆击几率决定的上限：\\n1点：储存12%伤害，伤害上限为(601.5+攻击强度的6%)点。\\n2点：储存24%伤害，伤害上限为(969+攻击强度的12%)点。\\n3点：储存36%伤害，伤害上限为(1336.5+攻击强度的18%)点。\\n4点：储存48%伤害，伤害上限为(1704+攻击强度的24%)点。\\n5点：储存60%伤害，伤害上限为(2071.5+攻击强度的30%)点。","spellId":1325758}]},{"id":"rogue-safe-fall","name":"安全降落","en":"Safe Fall","icon":"inv_feather_01","level":40,"status":"same","tab":"敏锐","talentOnly":false,"ranks":[{"rank":null,"level":40,"cost":null,"costNum":0,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"减少从高处坠落所受的伤害。","spellId":1860}]},{"id":"calc-rogue-subtlety-premeditation","name":"预谋","en":"Premeditation","icon":"spell_shadow_possession","level":null,"status":"talent","tab":"敏锐","talentOnly":true,"ranks":[{"rank":null,"level":null,"cost":null,"costNum":0,"cast":"瞬发","cooldown":"2分钟冷却时间","cooldownSec":120,"text":"为你的目标增加2个连击点数。你必须在20秒内增加或消耗这些连击点数，否则它们就会消失。","spellId":14183}]},{"id":"calc-rogue-subtlety-ghostly-strike","name":"鬼魅攻击","en":"Ghostly Strike","icon":"spell_shadow_curse","level":null,"status":"talent","tab":"敏锐","talentOnly":true,"ranks":[{"rank":null,"level":null,"cost":"40能量","costNum":40,"cast":"瞬发","cooldown":"20秒冷却时间","cooldownSec":20,"text":"打击敌人，造成125%（主手装备匕首时为180%）武器伤害，并使你的躲闪几率提高15%，持续7秒，且在7秒内施放的下一个伏击或绞喉不需要潜行。奖励1个连击点。\\n\\n需要近战武器","spellId":14278}]},{"id":"calc-rogue-subtlety-preparation","name":"伺机待发","en":"Preparation","icon":"spell_shadow_antishadow","level":null,"status":"talent","tab":"敏锐","talentOnly":true,"ranks":[{"rank":null,"level":null,"cost":null,"costNum":0,"cast":"瞬发","cooldown":"10分钟冷却时间","cooldownSec":600,"text":"激活之后，这项技能立刻令你的其它潜行者技能的冷却时间结束。","spellId":14185}]},{"id":"calc-rogue-subtlety-hemorrhage","name":"出血","en":"Hemorrhage","icon":"spell_shadow_lifedrain","level":null,"status":"talent","tab":"敏锐","talentOnly":true,"ranks":[{"rank":null,"level":null,"cost":"35能量","costNum":35,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"发动瞬发打击，造成145%武器伤害（装备匕首时为210%），并使目标受到来自潜行者的割裂和绞喉伤害提高40%，持续15秒。奖励1个连击点数。\\n\\n需要近战武器","spellId":16511}]},{"id":"rogue-pick-lock","name":"开锁","en":"Pick Lock","icon":"spell_nature_moonkey","level":1,"status":"changed","tab":"开锁","talentOnly":false,"ranks":[{"rank":null,"level":1,"cost":null,"costNum":0,"cast":"5秒施法时间","cooldown":null,"cooldownSec":0,"text":"可以打开上锁的箱子和门。","spellId":1804}]},{"id":"rogue-crippling-poison","name":"致残毒药","en":"Crippling Poison","icon":"ability_poisonsting","level":20,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":1,"level":20,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有30%的几率令敌人中毒，使其移动速度降低50%，持续12秒。","spellId":3420}]},{"id":"rogue-instant-poison","name":"速效毒药","en":"Instant Poison","icon":"ability_poisons","level":20,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":1,"level":20,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有20%的几率使敌人中毒，立即对其造成16到20点自然伤害。可使用60次。","spellId":8681}]},{"id":"rogue-poisons","name":"毒药","en":"Poisons","icon":"trade_brewpoison","level":20,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":null,"level":20,"cost":null,"costNum":0,"cast":"瞬发","cooldown":null,"cooldownSec":0,"text":"你可以使用各种材料制造并调配毒药。","spellId":2842}]},{"id":"rogue-mind-numbing-poison","name":"麻痹药膏","en":"Mind-numbing Poison","icon":"spell_nature_nullifydisease","level":24,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":1,"level":24,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有20%的几率令敌人中毒，使其施法时间延长40%，持续10秒。可使用75次。","spellId":5763}]},{"id":"rogue-instant-poison-ii","name":"速效毒药 II","en":"Instant Poison II","icon":"ability_poisons","level":28,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":2,"level":28,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有20%的几率使敌人中毒，立即对其造成25到31点自然伤害。可使用85次。","spellId":8687}]},{"id":"rogue-deadly-poison","name":"致命毒药","en":"Deadly Poison","icon":"ability_rogue_dualweild","level":30,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":1,"level":30,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有30%的几率令敌人中毒，在12秒内对其造成32点自然伤害，对单一目标最多可以叠加5次。可使用90次。","spellId":2835}]},{"id":"rogue-wound-poison","name":"致伤毒药","en":"Wound Poison","icon":"inv_misc_herb_16","level":32,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":1,"level":32,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有30%的几率使敌人中毒，使其受到的所有治疗效果降低67，持续15秒。对单一目标最多叠加5次。可使用90次。","spellId":13220}]},{"id":"rogue-blinding-powder","name":"致盲粉","en":"Blinding Powder","icon":"inv_misc_ammo_gunpowder_02","level":34,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":null,"level":34,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"制造供致盲技能使用的材料。","spellId":6510}]},{"id":"rogue-instant-poison-iii","name":"速效毒药 III","en":"Instant Poison III","icon":"ability_poisons","level":36,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":3,"level":36,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有20%的几率使敌人中毒，立即对其造成35到45点自然伤害。可使用105次。","spellId":8691}]},{"id":"rogue-deadly-poison-ii","name":"致命毒药 II","en":"Deadly Poison II","icon":"ability_rogue_dualweild","level":38,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":2,"level":38,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有30%的几率令敌人中毒，在12秒内对其造成48点自然伤害，对单一目标最多可以叠加5次。可使用115次。","spellId":2837}]},{"id":"rogue-mind-numbing-poison-ii","name":"麻痹毒药 II","en":"Mind-numbing Poison II","icon":"spell_nature_nullifydisease","level":38,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":2,"level":38,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有20%的几率令敌人中毒，使其施法时间延长50%，持续12秒。可使用115次。","spellId":8694}]},{"id":"rogue-wound-poison-ii","name":"致伤毒药 II","en":"Wound Poison II","icon":"inv_misc_herb_16","level":40,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":2,"level":40,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有30%的几率使敌人中毒，使其受到的所有治疗效果降低92，持续15秒。对单一目标最多叠加5次。可使用115次。","spellId":13228}]},{"id":"rogue-instant-poison-iv","name":"速效毒药 IV","en":"Instant Poison IV","icon":"ability_poisons","level":44,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":4,"level":44,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有20%的几率使敌人中毒，立即对其造成54到68点自然伤害。可使用1800次。","spellId":11341}]},{"id":"rogue-deadly-poison-iii","name":"致命毒药 III","en":"Deadly Poison III","icon":"ability_rogue_dualweild","level":46,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":3,"level":46,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有30%的几率令敌人中毒，在12秒内对其造成76点自然伤害，对单一目标最多可以叠加5次。可使用135次。","spellId":11357}]},{"id":"rogue-wound-poison-iii","name":"致伤毒药 III","en":"Wound Poison III","icon":"inv_misc_herb_16","level":48,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":3,"level":48,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有30%的几率使敌人中毒，使其受到的所有治疗效果降低128，持续15秒。对单一目标最多叠加5次。可使用135次。","spellId":13229}]},{"id":"rogue-crippling-poison-ii","name":"致残毒药 II","en":"Crippling Poison II","icon":"ability_poisonsting","level":50,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":2,"level":50,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有30%的几率令敌人中毒，使其移动速度降低70%，持续12秒。","spellId":3421}]},{"id":"rogue-instant-poison-v","name":"速效毒药 V","en":"Instant Poison V","icon":"ability_poisons","level":52,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":5,"level":52,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有20%的几率使敌人中毒，立即对其造成74到96点自然伤害。可使用150次。","spellId":11342}]},{"id":"rogue-mind-numbing-poison-iii","name":"麻痹毒药 III","en":"Mind-numbing Poison III","icon":"spell_nature_nullifydisease","level":52,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":3,"level":52,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有20%的几率令敌人中毒，使其施法时间延长60%，持续14秒。可使用225次。","spellId":11400}]},{"id":"rogue-deadly-poison-iv","name":"致命毒药 IV","en":"Deadly Poison IV","icon":"ability_rogue_dualweild","level":54,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":4,"level":54,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有30%的几率令敌人中毒，在12秒内对其造成96点自然伤害，对单一目标最多可以叠加5次。可使用240次。","spellId":11358}]},{"id":"rogue-wound-poison-iv","name":"致伤毒药 IV","en":"Wound Poison IV","icon":"inv_misc_herb_16","level":56,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":4,"level":56,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有30%的几率使敌人中毒，使其受到的所有治疗效果降低165，持续15秒。对单一目标最多叠加5次。可使用240次。","spellId":13230}]},{"id":"rogue-deadly-poison-v","name":"致命毒药 V","en":"Deadly Poison V","icon":"ability_rogue_dualweild","level":60,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":5,"level":60,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有30%的几率令敌人中毒，在12秒内对其造成124点自然伤害，对单一目标最多可以叠加5次。可使用240次。","spellId":25347}]},{"id":"rogue-instant-poison-vi","name":"速效毒药 VI","en":"Instant Poison VI","icon":"ability_poisons","level":60,"status":"changed","tab":"毒药","talentOnly":false,"ranks":[{"rank":6,"level":60,"cost":null,"costNum":0,"cast":"3秒施法时间","cooldown":null,"cooldownSec":0,"text":"给一件武器浸毒，效果持续30分钟。\\n每次攻击都有20%的几率使敌人中毒，立即对其造成91到121点自然伤害。可使用250次。","spellId":11343}]}],"trees":[{"id":"Assassination","name":"奇袭","icon":"ability_rogue_eviscerate","talents":[{"id":"calc-rogue-assassination-improved-gouge","name":"强化凿击","icon":"ability_gouge","tier":0,"col":0,"maxRank":3,"rankTexts":["使你的凿击技能持续时间延长0.5秒。","使你的凿击技能持续时间延长1秒。","使你的凿击技能持续时间延长1.5秒。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["从战斗移到奇袭"],"kind":"modified"},{"id":"calc-rogue-assassination-remorseless-attacks","name":"冷酷攻击","icon":"ability_fiegndead","tier":0,"col":1,"maxRank":2,"rankTexts":["击杀一个能为你提供经验值或荣誉值的敌人后，使你的下一次邪恶攻击、背刺、伏击、毁伤或鬼魅攻击的爆击几率提高20%。持续20秒。","击杀一个能为你提供经验值或荣誉值的敌人后，使你的下一次邪恶攻击、背刺、伏击、毁伤或鬼魅攻击的爆击几率提高40%。持续20秒。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"modified"},{"id":"calc-rogue-assassination-malice","name":"恶意","icon":"ability_racial_bloodrage","tier":0,"col":2,"maxRank":5,"rankTexts":["使你所有攻击和毒药的爆击几率提高1%。","使你所有攻击和毒药的爆击几率提高2%。","使你所有攻击和毒药的爆击几率提高3%。","使你所有攻击和毒药的爆击几率提高4%。","使你所有攻击和毒药的爆击几率提高5%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"modified"},{"id":"calc-rogue-assassination-ruthlessness","name":"无情","icon":"ability_druid_disembowel","tier":1,"col":0,"maxRank":3,"rankTexts":["使你的终结技有20%的几率为目标增加一个连击点数。","使你的终结技有40%的几率为目标增加一个连击点数。","使你的终结技有60%的几率为目标增加一个连击点数。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"unchanged"},{"id":"calc-rogue-assassination-improved-expose-armor","name":"强化破甲","icon":"ability_warrior_riposte","tier":1,"col":1,"maxRank":2,"rankTexts":["使你的破甲消耗的能量值降低5点，并在以5个连击点数施放时返还1个连击点。","使你的破甲消耗的能量值降低10点，并在以5个连击点数施放时返还2个连击点。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["从第3层移到第2层"],"kind":"modified"},{"id":"calc-rogue-assassination-improved-slice-and-dice","name":"强化切割","icon":"ability_rogue_slicedice","tier":1,"col":3,"maxRank":3,"rankTexts":["使你的切割技能的效果持续时间延长15%。","使你的切割技能的效果持续时间延长30%。","使你的切割技能的效果持续时间延长45%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"unchanged"},{"id":"calc-rogue-assassination-vigor","name":"精力","icon":"spell_nature_earthbindtotem","tier":2,"col":0,"maxRank":2,"rankTexts":["使你的能量值上限提高5点。","使你的能量值上限提高10点。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["2个等级（经典旧世：1）","从第7层移到第3层"],"kind":"modified"},{"id":"rogue-blood-splatter","name":"鲜血飞溅","icon":"ability_rogue_rupture","tier":2,"col":1,"maxRank":1,"rankTexts":["使你的割裂持续时间延长6秒，绞喉持续时间延长9秒。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"added"},{"id":"calc-rogue-assassination-lethality","name":"致命偷袭","icon":"ability_criticalstrike","tier":2,"col":2,"maxRank":2,"rankTexts":["使你的邪恶攻击、凿击、背刺、毁伤、鬼魅攻击和出血技能的爆击伤害加成提高10%。","使你的邪恶攻击、凿击、背刺、毁伤、鬼魅攻击和出血技能的爆击伤害加成提高20%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":"calc-rogue-assassination-malice","prereqName":"恶意","changes":["2个等级（经典旧世：5）"],"kind":"modified"},{"id":"calc-rogue-assassination-vile-poisons","name":"恶性毒药","icon":"ability_rogue_feigndeath","tier":3,"col":0,"maxRank":5,"rankTexts":["使你的毒素所造成的伤害提高4%，并使你的毒药抵抗驱散效果的几率提高8%。","使你的毒素所造成的伤害提高8%，并使你的毒药抵抗驱散效果的几率提高16%。","使你的毒素所造成的伤害提高12%，并使你的毒药抵抗驱散效果的几率提高24%。","使你的毒素所造成的伤害提高16%，并使你的毒药抵抗驱散效果的几率提高32%。","使你的毒素所造成的伤害提高20%，并使你的毒药抵抗驱散效果的几率提高40%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["从第2栏移到第1栏"],"kind":"moved"},{"id":"calc-rogue-assassination-cold-blood","name":"冷血","icon":"spell_ice_lament","tier":3,"col":1,"maxRank":1,"rankTexts":["激活后，使你的下一次邪恶攻击、背刺、伏击、刺骨或毁伤的爆击几率提高100%。"],"cost":null,"costNum":0,"cooldownSec":180,"prereqId":null,"prereqName":null,"changes":["从第5层移到第4层"],"kind":"modified"},{"id":"calc-rogue-assassination-improved-poisons","name":"强化毒药","icon":"ability_poisons","tier":3,"col":2,"maxRank":5,"rankTexts":["使你对目标施加毒药的几率提高2%，并使毒药生效时有10%的几率不消耗使用次数。","使你对目标施加毒药的几率提高4%，并使毒药生效时有20%的几率不消耗使用次数。","使你对目标施加毒药的几率提高6%，并使毒药生效时有30%的几率不消耗使用次数。","使你对目标施加毒药的几率提高8%，并使毒药生效时有40%的几率不消耗使用次数。","使你对目标施加毒药的几率提高10%，并使毒药生效时有50%的几率不消耗使用次数。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"modified"},{"id":"calc-rogue-assassination-relentless-strikes","name":"无情打击","icon":"ability_warrior_decisivestrike","tier":4,"col":0,"maxRank":5,"rankTexts":["你的终结技每消耗一个连击点数都有4%的几率恢复25点能量。","你的终结技每消耗一个连击点数都有8%的几率恢复25点能量。","你的终结技每消耗一个连击点数都有12%的几率恢复25点能量。","你的终结技每消耗一个连击点数都有16%的几率恢复25点能量。","你的终结技每消耗一个连击点数都有20%的几率恢复25点能量。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["5个等级（经典旧世：1）","从第3层移到第5层"],"kind":"modified"},{"id":"calc-rogue-assassination-venom","name":"毒针","icon":"inv_sword_31","tier":4,"col":1,"maxRank":1,"rankTexts":["你的刺击会使你造成的毒药伤害提高30%，施加毒药的几率提高20%，持续6秒。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"added"},{"id":"calc-rogue-assassination-improved-kidney-shot","name":"强化肾击","icon":"ability_rogue_kidneyshot","tier":4,"col":2,"maxRank":2,"rankTexts":["被你的肾击昏迷的敌人，受到你的毒药和攻击的伤害提高5%。","被你的肾击昏迷的敌人，受到你的毒药和攻击的伤害提高10%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["2个等级（经典旧世：3）"],"kind":"modified"},{"id":"calc-rogue-assassination-seal-fate","name":"封印命运","icon":"spell_shadow_chilltouch","tier":5,"col":2,"maxRank":3,"rankTexts":["可增加连击点数的技能造成爆击时，有33%的几率额外增加一个连击点数。","可增加连击点数的技能造成爆击时，有66%的几率额外增加一个连击点数。","可增加连击点数的技能造成爆击时，有100%的几率额外增加一个连击点数。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["3个等级（经典旧世：5）","从第2栏移到第3栏","不再需要「冷血」"],"kind":"modified"},{"id":"calc-rogue-assassination-mutilate","name":"毁伤","icon":"ability_rogue_deadlybrew","tier":6,"col":1,"maxRank":1,"rankTexts":["立即用两把武器攻击，每把武器造成100%武器伤害，外加44点伤害。对中毒目标造成的伤害提高50%。奖励2个连击点。"],"cost":"60能量","costNum":60,"cooldownSec":0,"prereqId":"calc-rogue-assassination-venom","prereqName":"毒针","changes":[],"kind":"added"}]},{"id":"Combat","name":"战斗","icon":"ability_backstab","talents":[{"id":"rogue-coup-de-grace","name":"致命一击","icon":"ability_rogue_eviscerate","tier":0,"col":0,"maxRank":3,"rankTexts":["使你的刺骨技能所造成的伤害提高7%，死亡印记技能所造成的伤害和伤害储存比例提高7%。","使你的刺骨技能所造成的伤害提高13%，死亡印记技能所造成的伤害和伤害储存比例提高13%。","使你的刺骨技能所造成的伤害提高20%，死亡印记技能所造成的伤害和伤害储存比例提高20%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["取代「强化刺骨」","从奇袭移到战斗"],"kind":"modified"},{"id":"rogue-efficient-strikes","name":"高效打击","icon":"spell_shadow_ritualofsacrifice","tier":0,"col":1,"maxRank":2,"rankTexts":["使你的邪恶攻击和出血技能所消耗的能量值减少3点。","使你的邪恶攻击和出血技能所消耗的能量值减少5点。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["已改名，原为「强化邪恶攻击」"],"kind":"modified"},{"id":"calc-rogue-combat-lightning-reflexes","name":"闪电反射","icon":"spell_nature_invisibilty","tier":0,"col":2,"maxRank":5,"rankTexts":["使你的躲闪几率提高1%。","使你的躲闪几率提高2%。","使你的躲闪几率提高3%。","使你的躲闪几率提高4%。","使你的躲闪几率提高5%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"unchanged"},{"id":"calc-rogue-combat-puncturing-wounds","name":"穿刺之伤","icon":"ability_backstab","tier":1,"col":0,"maxRank":3,"rankTexts":["使你的背刺爆击几率提高10%、毁伤爆击几率提高5%，并使背刺有15%的几率额外增加一个连击点数。","使你的背刺爆击几率提高20%、毁伤爆击几率提高10%，并使背刺有30%的几率额外增加一个连击点数。","使你的背刺爆击几率提高30%、毁伤爆击几率提高15%，并使背刺有45%的几率额外增加一个连击点数。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"added"},{"id":"calc-rogue-combat-deflection","name":"偏斜","icon":"ability_parry","tier":1,"col":1,"maxRank":3,"rankTexts":["使你的招架几率提高2%。","使你的招架几率提高4%。","使你的招架几率提高6%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["3个等级（经典旧世：5）"],"kind":"modified"},{"id":"calc-rogue-combat-precision","name":"精确","icon":"ability_marksmanship","tier":1,"col":2,"maxRank":3,"rankTexts":["使你击中目标的几率提高1%。","使你击中目标的几率提高2%。","使你击中目标的几率提高3%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["3个等级（经典旧世：5）"],"kind":"modified"},{"id":"calc-rogue-combat-improved-sprint","name":"强化疾跑","icon":"ability_rogue_sprint","tier":1,"col":3,"maxRank":2,"rankTexts":["使你在启动疾跑技能时有50%的几率移除所有移动限制效果。","使你在启动疾跑技能时有100%的几率移除所有移动限制效果。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["从第3层移到第2层"],"kind":"moved"},{"id":"calc-rogue-combat-endurance","name":"耐久","icon":"spell_shadow_shadowward","tier":2,"col":0,"maxRank":2,"rankTexts":["使你的疾跑和闪避技能冷却时间缩短30%。","使你的疾跑和闪避技能冷却时间缩短60%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"modified"},{"id":"calc-rogue-combat-riposte","name":"还击","icon":"ability_warrior_challange","tier":2,"col":1,"maxRank":1,"rankTexts":["在招架了敌人的攻击之后可以使用的技能，对目标造成150%的武器伤害，并使其被缴械，持续6秒。"],"cost":"10能量","costNum":10,"cooldownSec":6,"prereqId":"calc-rogue-combat-deflection","prereqName":"偏斜","changes":[],"kind":"unchanged"},{"id":"rogue-composure","name":"沉着","icon":"ability_rogue_fleetfooted","tier":2,"col":3,"maxRank":2,"rankTexts":["使你的蓄势待发技能额外减少5点能量消耗。","使你的蓄势待发技能额外减少10点能量消耗。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"added"},{"id":"calc-rogue-combat-improved-kick","name":"强化脚踢","icon":"ability_kick","tier":3,"col":0,"maxRank":2,"rankTexts":["使你的脚踢技能有50%的几率令目标沉默2秒。","使你的脚踢技能有100%的几率令目标沉默2秒。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"unchanged"},{"id":"rogue-flawless-execution","name":"完美处刑","icon":"inv_sword_35","tier":3,"col":1,"maxRank":1,"rankTexts":["使你的刺骨消耗的能量值降低15点。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"added"},{"id":"calc-rogue-combat-weapon-expertise","name":"武器专家","icon":"spell_holy_blessingofstrength","tier":3,"col":2,"maxRank":2,"rankTexts":["使你的攻击被躲闪或招架的几率降低1%。","使你的攻击被躲闪或招架的几率降低2%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":"calc-rogue-combat-precision","prereqName":"精确","changes":["从第6层移到第4层","需要「精确」（经典旧世：「剑刃乱舞」）"],"kind":"modified"},{"id":"calc-rogue-combat-aggression","name":"侵略","icon":"ability_racial_avatar","tier":3,"col":3,"maxRank":3,"rankTexts":["使你的邪恶攻击和刺骨技能的伤害提高10%。","使你的邪恶攻击和刺骨技能的伤害提高20%。","使你的邪恶攻击和刺骨技能的伤害提高30%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["从第6层移到第4层"],"kind":"modified"},{"id":"calc-rogue-combat-dual-wield-specialization","name":"双武器专精","icon":"ability_dualwield","tier":4,"col":0,"maxRank":2,"rankTexts":["使你的副手武器造成的伤害提高50%。","使你的副手武器造成的伤害提高100%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["2个等级（经典旧世：5）","从第4层移到第5层","不再需要「精确」"],"kind":"modified"},{"id":"calc-rogue-combat-blade-flurry","name":"剑刃乱舞","icon":"ability_warrior_punishingblow","tier":4,"col":1,"maxRank":1,"rankTexts":["使你的近战攻击速度提高20%，并使你的近战攻击命中附近的一个额外对手。持续15秒。"],"cost":"25能量","costNum":25,"cooldownSec":120,"prereqId":null,"prereqName":null,"changes":[],"kind":"modified"},{"id":"calc-rogue-combat-hack-and-slash","name":"劈斩","icon":"inv_sword_27","tier":4,"col":2,"maxRank":5,"rankTexts":["使你的近战武器攻击根据武器类型获得不同增益。\\n\\n斧/剑：你的成功近战攻击有1%的几率对目标触发一次额外攻击。\\n\\n匕首/拳套：使你的爆击几率提高1%。\\n\\n锤：你的攻击无视\\n目标3%的护甲值。","使你的近战武器攻击根据武器类型获得不同增益。\\n\\n斧/剑：你的成功近战攻击有2%的几率对目标触发一次额外攻击。\\n\\n匕首/拳套：使你的爆击几率提高2%。\\n\\n锤：你的攻击无视\\n目标6%的护甲值。","使你的近战武器攻击根据武器类型获得不同增益。\\n\\n斧/剑：你的成功近战攻击有3%的几率对目标触发一次额外攻击。\\n\\n匕首/拳套：使你的爆击几率提高3%。\\n\\n锤：你的攻击无视\\n目标9%的护甲值。","使你的近战武器攻击根据武器类型获得不同增益。\\n\\n斧/剑：你的成功近战攻击有4%的几率对目标触发一次额外攻击。\\n\\n匕首/拳套：使你的爆击几率提高4%。\\n\\n锤：你的攻击无视\\n目标12%的护甲值。","使你的近战武器攻击根据武器类型获得不同增益。\\n\\n斧/剑：你的成功近战攻击有5%的几率对目标触发一次额外攻击。\\n\\n匕首/拳套：使你的爆击几率提高5%。\\n\\n锤：你的攻击无视\\n目标15%的护甲值。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["取代「剑类武器专精」"],"kind":"modified"},{"id":"rogue-flash-of-steel","name":"刃光乍现","icon":"ability_rogue_restlessblades","tier":5,"col":2,"maxRank":5,"rankTexts":["使你的刺击产生的能量增加3点，冷却时间缩短0.4秒。","使你的刺击产生的能量增加6点，冷却时间缩短0.8秒。","使你的刺击产生的能量增加9点，冷却时间缩短1.2秒。","使你的刺击产生的能量增加12点，冷却时间缩短1.6秒。","使你的刺击产生的能量增加15点，冷却时间缩短2.0秒。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"added"},{"id":"calc-rogue-combat-adrenaline-rush","name":"冲动","icon":"spell_shadow_shadowworddominate","tier":6,"col":1,"maxRank":1,"rankTexts":["使你的能量值回复速度提高100%，持续15秒。"],"cost":null,"costNum":0,"cooldownSec":300,"prereqId":"calc-rogue-combat-blade-flurry","prereqName":"剑刃乱舞","changes":["需要「剑刃乱舞」"],"kind":"modified"}]},{"id":"Subtlety","name":"敏锐","icon":"ability_stealth","talents":[{"id":"calc-rogue-subtlety-setup","name":"调整","icon":"spell_nature_mirrorimage","tier":0,"col":0,"maxRank":3,"rankTexts":["使你在躲闪目标的攻击或完全抵抗其法术后，有15%的几率为该目标增加一个连击点数。","使你在躲闪目标的攻击或完全抵抗其法术后，有30%的几率为该目标增加一个连击点数。","使你在躲闪目标的攻击或完全抵抗其法术后，有45%的几率为该目标增加一个连击点数。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["从第4层移到第1层"],"kind":"moved"},{"id":"calc-rogue-subtlety-master-of-deception","name":"欺诈高手","icon":"spell_shadow_charm","tier":0,"col":1,"maxRank":3,"rankTexts":["当你在潜行状态下时，降低敌人侦测到你的几率，等同于你的等级提高了1级。","当你在潜行状态下时，降低敌人侦测到你的几率，等同于你的等级提高了2级。","当你在潜行状态下时，降低敌人侦测到你的几率，等同于你的等级提高了3级。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["3个等级（经典旧世：5）"],"kind":"modified"},{"id":"calc-rogue-subtlety-opportunity","name":"伺机而动","icon":"ability_warrior_warcry","tier":0,"col":2,"maxRank":5,"rankTexts":["使你的背刺、绞喉、伏击和毁伤技能造成的伤害提高4%。","使你的背刺、绞喉、伏击和毁伤技能造成的伤害提高8%。","使你的背刺、绞喉、伏击和毁伤技能造成的伤害提高12%。","使你的背刺、绞喉、伏击和毁伤技能造成的伤害提高16%。","使你的背刺、绞喉、伏击和毁伤技能造成的伤害提高20%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"modified"},{"id":"calc-rogue-subtlety-dirty-deeds","name":"卑鄙","icon":"spell_shadow_summonsuccubus","tier":1,"col":0,"maxRank":2,"rankTexts":["使你的偷袭和绞喉消耗的能量值降低10点，且绞喉不再要求你位于目标身后。","使你的偷袭和绞喉消耗的能量值降低20点，且绞喉不再要求你位于目标身后。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["从第5层移到第2层"],"kind":"modified"},{"id":"calc-rogue-subtlety-camouflage","name":"伪装","icon":"ability_stealth","tier":1,"col":1,"maxRank":3,"rankTexts":["使你潜行时的移动速度惩罚降低5%，并使潜行的冷却时间缩短2秒。","使你潜行时的移动速度惩罚降低10%，并使潜行的冷却时间缩短4秒。","使你潜行时的移动速度惩罚降低15%，并使潜行的冷却时间缩短6秒。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["3个等级（经典旧世：5）","从第3栏移到第2栏"],"kind":"modified"},{"id":"calc-rogue-subtlety-improved-ambush","name":"强化伏击","icon":"ability_rogue_ambush","tier":1,"col":2,"maxRank":3,"rankTexts":["使你的伏击技能造成爆击的几率提高15%。","使你的伏击技能造成爆击的几率提高30%。","使你的伏击技能造成爆击的几率提高45%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["从第3层移到第2层"],"kind":"moved"},{"id":"calc-rogue-subtlety-dirty-tricks","name":"邪恶计谋","icon":"ability_sap","tier":1,"col":3,"maxRank":2,"rankTexts":["使你的闷棍和致盲技能消耗的能量值减少25%。","使你的闷棍和致盲技能消耗的能量值减少50%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"added"},{"id":"calc-rogue-subtlety-initiative","name":"先发制人","icon":"spell_shadow_fumble","tier":2,"col":0,"maxRank":3,"rankTexts":["使你有33%的几率在使用伏击、绞喉或偷袭技能后获得1个额外的连击点数。","使你有67%的几率在使用伏击、绞喉或偷袭技能后获得1个额外的连击点数。","使你有100%的几率在使用伏击、绞喉或偷袭技能后获得1个额外的连击点数。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"modified"},{"id":"calc-rogue-subtlety-premeditation","name":"预谋","icon":"spell_shadow_possession","tier":2,"col":1,"maxRank":1,"rankTexts":["为你的目标增加2个连击点数。你必须在20秒内增加或消耗这些连击点数，否则它们就会消失。"],"cost":null,"costNum":0,"cooldownSec":120,"prereqId":null,"prereqName":null,"changes":["从第7层移到第3层","不再需要「伺机待发」","不再需要潜行"],"kind":"modified"},{"id":"calc-rogue-subtlety-serrated-blades","name":"锯齿利刃","icon":"inv_sword_17","tier":2,"col":2,"maxRank":3,"rankTexts":["使你的攻击忽略目标3%的护甲，并使你的割裂技能造成的伤害提高10%。","使你的攻击忽略目标6%的护甲，并使你的割裂技能造成的伤害提高20%。","使你的攻击忽略目标9%的护甲，并使你的割裂技能造成的伤害提高30%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["从第4层移到第3层"],"kind":"modified"},{"id":"calc-rogue-subtlety-elusiveness","name":"飘忽不定","icon":"spell_magic_lesserinvisibilty","tier":3,"col":0,"maxRank":2,"rankTexts":["使你的消失和致盲技能的冷却时间缩短45秒。","使你的消失和致盲技能的冷却时间缩短90秒。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":["从第2层移到第4层"],"kind":"modified"},{"id":"calc-rogue-subtlety-ghostly-strike","name":"鬼魅攻击","icon":"spell_shadow_curse","tier":3,"col":1,"maxRank":1,"rankTexts":["打击敌人，造成125%（主手装备匕首时为180%）武器伤害，并使你的躲闪几率提高15%，持续7秒，且在7秒内施放的下一个伏击或绞喉不需要潜行。奖励1个连击点。"],"cost":"40能量","costNum":40,"cooldownSec":20,"prereqId":null,"prereqName":null,"changes":["从第3层移到第4层"],"kind":"modified"},{"id":"rogue-quick-getaway","name":"迅捷脱身","icon":"ability_rogue_blackjack","tier":3,"col":3,"maxRank":2,"rankTexts":["使你能同时闷棍的目标数量上限提高1个，并使你在闷棍目标后的3秒内移动速度提高15%。","使你能同时闷棍的目标数量上限提高1个，并使你在闷棍目标后的3秒内移动速度提高30%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":"calc-rogue-subtlety-dirty-tricks","prereqName":"邪恶计谋","changes":[],"kind":"added"},{"id":"calc-rogue-subtlety-heightened-senses","name":"察觉","icon":"ability_ambush","tier":4,"col":0,"maxRank":2,"rankTexts":["使你的潜行侦测相当于提高1级，并使你被法术和远程攻击命中的几率降低2%。","使你的潜行侦测相当于提高3级，并使你被法术和远程攻击命中的几率降低4%。"],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"modified"},{"id":"calc-rogue-subtlety-preparation","name":"伺机待发","icon":"spell_shadow_antishadow","tier":4,"col":1,"maxRank":1,"rankTexts":["激活之后，这项技能立刻令你的其它潜行者技能的冷却时间结束。"],"cost":null,"costNum":0,"cooldownSec":600,"prereqId":null,"prereqName":null,"changes":[],"kind":"unchanged"},{"id":"calc-rogue-subtlety-hemorrhage","name":"出血","icon":"spell_shadow_lifedrain","tier":4,"col":2,"maxRank":1,"rankTexts":["发动瞬发打击，造成145%武器伤害（装备匕首时为210%），并使目标受到来自潜行者的割裂和绞喉伤害提高40%，持续15秒。奖励1个连击点数。"],"cost":"35能量","costNum":35,"cooldownSec":0,"prereqId":"calc-rogue-subtlety-serrated-blades","prereqName":"锯齿利刃","changes":["从第4栏移到第3栏"],"kind":"modified"},{"id":"rogue-boot-knife","name":"靴中剑","icon":"inv_sword_32","tier":5,"col":2,"maxRank":5,"rankTexts":["Grants your Shank ability a 20% chance to add 2 Combo Points to the target and cause your next Finishing Move to cost 10 less Energy.","Grants your Shank ability a 40% chance to add 2 Combo Points to the target and cause your next Finishing Move to cost 10 less Energy.","Grants your Shank ability a 60% chance to add 2 Combo Points to the target and cause your next Finishing Move to cost 10 less Energy.","Grants your Shank ability a 80% chance to add 2 Combo Points to the target and cause your next Finishing Move to cost 10 less Energy.","Grants your Shank ability a 100% chance to add 2 Combo Points to the target and cause your next Finishing Move to cost 10 less Energy."],"cost":null,"costNum":0,"cooldownSec":0,"prereqId":null,"prereqName":null,"changes":[],"kind":"added"},{"id":"rogue-death-mark","name":"死亡印记","icon":"ability_creature_cursed_02","tier":6,"col":1,"maxRank":1,"rankTexts":["终结技，标记目标，每有一个连击点数，储存一部分你的攻击对该目标造成的伤害。绞喉和割裂伤害的储存比例翻倍。6秒后，对目标造成储存的伤害，但伤害不超过由攻击强度和爆击几率决定的上限：\\n1点：储存12%伤害，伤害上限为(254.93+攻击强度的6.18%)点。\\n2点：储存24%伤害，伤害上限为(412.52+攻击强度的12.36%)点。\\n3点：储存36%伤害，伤害上限为(570.11+攻击强度的18.54%)点。\\n4点：储存48%伤害，伤害上限为(727.7+攻击强度的24.72%)点。\\n5点：储存60%伤害，伤害上限为(885.29+攻击强度的30.9%)点。"],"cost":"25能量","costNum":25,"cooldownSec":10,"prereqId":"calc-rogue-subtlety-preparation","prereqName":"伺机待发","changes":[],"kind":"added"}]}],"rules":{"maxPoints":51,"pointsPerTier":5,"firstPointLevel":10}}`);

const ABILITIES = DATA.spells;      // 技能：name=中文 / en=英文（逻辑键）/ ranks
const TALENTS = DATA.trees;         // 天赋树（中文）
const TALENT_RULES = DATA.rules;

/* 需要天赋点数才能解锁的技能以 status==='talent' 标记（与天赋同名） */

/* 分类分组（左侧技能栏展示顺序，按英文名匹配） */
const CATEGORIES = [
  { key: 'assassination', label: '奇袭', match: a => a.tab === '奇袭' },
  { key: 'combat',        label: '战斗', match: a => a.tab === '战斗' },
  { key: 'subtlety',      label: '敏锐', match: a => a.tab === '敏锐' },
  { key: 'other',         label: '其它', match: a => !['奇袭','战斗','敏锐','毒药'].includes(a.tab) },
];

/* 武器预设：可编辑。伤害为近似值（经典版武器），供快速试算 */
const WEAPON_PRESETS = [
  { id:'worn-dagger',   name:'破旧匕首',      en:'Worn Dagger',        level:1,  min:2,  max:4,   speed:1.5, type:'dagger' },
  { id:'blackened-defender', name:'熏黑短剑', en:'Blackened Defender', level:10, min:12, max:23,  speed:1.8, type:'sword'   },
  { id:'tail-spike',    name:'尾刺',          en:'Tail Spike',         level:12, min:13, max:25,  speed:1.7, type:'dagger' },
  { id:'shadowfang',    name:'影牙',          en:'Shadowfang',         level:24, min:28, max:53,  speed:1.7, type:'sword'   },
  { id:'blood-razor',   name:'血剃刀',        en:'Blood Razor',        level:27, min:30, max:57,  speed:2.0, type:'sword'   },
  { id:'heartseeker',   name:'寻心者',        en:'Heartseeker',        level:44, min:50, max:94,  speed:1.7, type:'dagger' },
  { id:'felstriker',    name:'魔击者',        en:'Felstriker',         level:60, min:66, max:123, speed:1.5, type:'dagger' },
  { id:'perdition',     name:'毁灭之刃',      en:"Perdition's Blade",  level:60, min:87, max:163, speed:1.8, type:'dagger' },
  { id:'chromatically', name:'多彩之剑',      en:'Chromatically Tempered Sword', level:60, min:106, max:198, speed:2.6, type:'sword' },
  { id:'custom',        name:'自定义武器',    en:'Custom',             level:1,  min:0,  max:0,   speed:1.8, type:'sword'   },
];

/* 种族初始属性（Classic Era，盗贼可选种族） */
const RACES = [
  { id:'human',    name:'人类',    str:21, agi:23, sta:21, hp:55 },
  { id:'nightelf', name:'暗夜精灵', str:18, agi:28, sta:20, hp:47 },
  { id:'dwarf',    name:'矮人',    str:23, agi:19, sta:24, hp:85 },
  { id:'gnome',    name:'侏儒',    str:16, agi:26, sta:21, hp:45 },
  { id:'orc',      name:'兽人',    str:24, agi:20, sta:23, hp:75 },
  { id:'troll',    name:'巨魔',    str:21, agi:25, sta:22, hp:65 },
  { id:'undead',   name:'亡灵',    str:20, agi:21, sta:22, hp:65 },
];

/* 每级基础属性成长（Classic 近似：+1 力量 +1 耐力 +2 敏捷 / 级） */
const LEVEL_GROWTH = { str:1, sta:1, agi:2 };

/* 装备栏槽位 */
const GEAR_SLOTS = [
  ['head','头部'],['neck','项链'],['shoulder','肩部'],['back','披风'],
  ['chest','胸部'],['wrist','手腕'],['hands','手部'],['waist','腰部'],
  ['legs','腿部'],['feet','脚部'],['ring1','戒指·一'],['ring2','戒指·二'],
  ['trinket1','饰品·一'],['trinket2','饰品·二'],
];

/* 目标种族（对控制效果的抗性差异） */
const TARGET_RACES = [
  { id:'none',  name:'普通（无控制抗性）', stun:1,    incap:1, blind:1 },
  { id:'orc',   name:'兽人 · 坚韧（昏迷时间 −25%）', stun:0.75, incap:1, blind:1 },
  { id:'undead',name:'亡灵 · 意志（被魅惑/恐惧几率低）', stun:1, incap:1, blind:1 },
];

/* ============================================================
 * 天赋效果引擎（Forever 1.60.1.71139 天赋文本数值，期望值口径）
 * ============================================================ */
function talentMods(state) {
  const pts = state.talents || {};
  const r = n => pts[n] || 0;
  const idx = (name, arr) => arr[r(name)] ?? 0;
  const m = {
    // 能量减免
    ssCost:        idx('高效打击', [0, 3, 5]),          // 邪恶攻击
    hemoCost:      idx('高效打击', [0, 3, 5]),          // 出血（同一天赋）
    eviscCost:     idx('完美处刑', [0, 15]),            // 刺骨
    eaCost:        idx('强化破甲', [0, 5, 10]),         // 破甲
    eaRefund:      idx('强化破甲', [0, 1, 2]),          // 破甲 5 星返还连击点
    cheapGarrote:  idx('卑鄙', [0, 10, 20]),            // 偷袭/绞喉
    sapBlindMul:   idx('邪恶计谋', [1, 0.75, 0.5]),     // 闷棍/致盲
    vigor:         idx('精力', [0, 5, 10]),
    // 伤害加成
    eviscDmg:      idx('致命一击', [0, .07, .13, .20]), // 刺骨（+死亡印记）
    aggression:    idx('侵略', [0, .10, .20, .30]),   // 1.60.1.71309 加强     // 邪恶攻击/刺骨
    opportunity:   0.04 * r('伺机而动'),                // 背刺/绞喉/伏击/毁伤
    ruptureDmg:    idx('锯齿利刃', [0, .10, .20, .30]),
    ignoreArmor:   0.03 * r('锯齿利刃'),
    dwSpec:        idx('双武器专精', [0, .50, 1.0]), // 1.60.1.71309 加强
    impKidney:     idx('强化肾击', [0, .05, .10]),
    lethality:     idx('致命偷袭', [0, .10, .20]),      // 爆伤加成技能集
    // 暴击加成
    critAll:       0.01 * r('恶意'),
    critBS:        idx('穿刺之伤', [0, .10, .20, .30]),
    critMutilate:  idx('穿刺之伤', [0, .05, .10, .15]),
    critAmbush:    idx('强化伏击', [0, .15, .30, .45]),
    // 命中（精确 + 武器专家：躲闪/招架降低近似为命中）
    hitPct:        0.01 * r('精确') + 0.01 * r('武器专家'),
    // 连击点 / 能量返还（期望值）
    ruthless:      idx('无情', [0, .2, .4, .6]),
    sealFate:      idx('封印命运', [0, .33, .66, 1]),
    initiative:    idx('先发制人', [0, .33, .67, 1]),
    relentless:    0.04 * r('无情打击'),                // 每点 4%/CP 回 25 能量
    // 刺击强化
    shankEnergy:   3 * r('刃光乍现'),
    shankCd:       0.4 * r('刃光乍现'),
    shankCp:       0.4 * r('靴中剑'),                   // 期望 CP = 2×20%/点
    // 时长
    sndDur:        idx('强化切割', [0, .15, .30, .45]),
    gougeDur:      idx('强化凿击', [0, .5, 1, 1.5]),
    bloodSpatter:  r('鲜血飞溅'),                           // 割裂 +6s / 绞喉 +9s
    // 蓄势待发（沉着）
    poisedExtra:   idx('沉着', [0, 5, 10]),
  };
  const mh = state.weapons?.mh;
  if (mh && (mh.type === 'dagger' || mh.type === 'fist')) m.critAll += 0.01 * r('劈斩');
  if (mh && mh.type === 'mace') m.ignoreArmor += 0.03 * r('劈斩');
  m.maxEnergy = 100 + m.vigor;
  return m;
}

/* Lethality 生效技能（爆伤 200% → 200%+加成） */
const LETHALITY_SET = new Set(['Sinister Strike','Gouge','Backstab','Mutilate','Ghostly Strike','Hemorrhage']);

/* 目标：物理减免 */
function targetMitigation(state, mods) {
  const armor = Math.max(0, state.target?.armor || 0);
  const eff = armor * (1 - Math.min(0.6, mods?.ignoreArmor || 0));
  const K = 400 + 85 * state.level;
  return Math.min(0.75, eff / (eff + K));
}

/* 目标：命中率（等级差惩罚近似：5% 基础未命中 + 每级 +2%） */
function targetHitPct(state, mods) {
  const diff = Math.max(0, (state.target?.level || state.level) - state.level);
  const bonus = Math.max(0, +state.baseHit || 0) + (mods?.hitPct || 0) * 100;
  return Math.max(5, Math.min(100, 95 - diff * 2 + bonus));
}

/* 目标种族对控制时长的修正 */
function ccDurationMul(type, target) {
  const race = TARGET_RACES.find(t => t.id === (target?.race || 'none')) || TARGET_RACES[0];
  return type === 'stun' ? race.stun : type === 'incap' ? race.incap : race.blind;
}

/* ============================================================
 * 属性与伤害引擎
 * ============================================================ */

/** 角色属性计算（等级 + 种族 + 装备 + 天赋暴击/命中加成） */
function computeStats(state) {
  // 用户直接输入最终值：攻强 / 暴击% / 命中%（天赋加成在其上叠加）
  const lv = state.level;
  const mods = talentMods(state);
  const ap = Math.max(0, Math.round(+state.baseAp || 0));
  const critPct = Math.max(0, +state.baseCrit || 0) + mods.critAll * 100;
  const hit = Math.max(0, +state.baseHit || 0) + mods.hitPct * 100;
  return { level: lv, ap, critPct, hit, mods };
}

/** 单手武器平均伤害（白字，含 AP 加成） */
function weaponHit(w, ap, speedOverride) {
  const speed = speedOverride ?? w.speed;
  return (w.min + w.max) / 2 + ap * speed / 14;
}

/** 按角色等级取已学会的最高级别 */
function bestRank(ability, level) {
  const rs = ability.ranks || [];
  return rs.filter(r => (r.level ?? ability.level ?? 1) <= level).pop() || null;
}

/** 单次技能伤害期望（天赋加成后、目标减免前；暴击与目标修正由模拟层叠加） */
function abilityDamage(ability, rank, state, stats, cpNow) {
  const en = ability.en || ability.name;
  const ap = stats.ap;
  const m = state._mods || talentMods(state);
  const mh = state.weapons.mh, oh = state.weapons.oh;
  const t = rank?.text || '';
  const flat = (re) => { const x = t.match(re); return x ? Number(x[1]) : 0; };
  const agg = 1 + m.aggression, opp = 1 + m.opportunity;

  switch (en) {
    case 'Sinister Strike':   // 邪恶攻击
      return { dmg: (weaponHit(mh, ap) + flat(/再加上(\d+)点额外伤害/)) * agg, cp: +1, note: '武器伤害 + 固定值' + (m.aggression ? '（侵略）' : '') };
    case 'Backstab':          // 背刺
      if (mh.type !== 'dagger') return null;
      return { dmg: (weaponHit(mh, ap) * 1.5 + flat(/外加(\d+)点伤害/)) * opp, cp: +1, note: '150% 武器伤害 + 固定值（主手匕首）' };
    case 'Ambush':            // 伏击
      if (mh.type !== 'dagger') return null;
      return { dmg: (weaponHit(mh, ap) * 2.5 + flat(/再加上(\d+)点额外伤害/)) * opp, cp: +1, note: '250% 武器伤害 + 固定值（潜行、主手匕首）' };
    case 'Mutilate': {        // 毁伤
      const bonus = flat(/提高(\d+)点/);
      const d = (weaponHit(mh, ap) * 1.0 + bonus) + (weaponHit(oh, ap, 1.5) * 1.0 + bonus) * (1 + m.dwSpec);
      return { dmg: d * opp * (state.poisonedTarget ? 1.5 : 1), cp: +2, note: `双武器各 100% + ${bonus}` + (m.dwSpec ? `（双武专精 +${Math.round(m.dwSpec*100)}% 副手）` : '') + (state.poisonedTarget ? '（目标中毒 ×1.5）' : '') };
    }
    case 'Shank': {           // 刺击（副手，产能量，必命中）
      const refund = 25 + m.shankEnergy;
      return { dmg: weaponHit(oh, ap) * 0.5 * (1 + m.dwSpec), cp: m.shankCp, energyBack: refund, noMiss: true,
               note: `副手 50% 武器伤害，回复 ${refund} 能量（净赚 ${refund - (rank?.costNum||5)}），必命中` };
    }
    case 'Hemorrhage':        // 出血
      return { dmg: weaponHit(mh, ap) * (mh.type === 'dagger' ? 2.10 : 1.45), cp: +1, note: (mh.type === 'dagger' ? '210%' : '145%') + ' 武器伤害', buff: { hemoDur: 15 } };
    case 'Ghostly Strike':    // 鬼魅攻击
      return { dmg: weaponHit(mh, ap) * (mh.type === 'dagger' ? 1.8 : 1.25), cp: +1, note: (mh.type === 'dagger' ? '180%' : '125%') + ' 武器伤害；7 秒内下一伏击/绞喉免潜行' };
    case 'Riposte':           // 还击
      return { dmg: weaponHit(mh, ap) * 1.5, cp: +1, note: '150% 武器伤害（需招架后）+ 缴械 6 秒' };
    case 'Gouge':             // 凿击
      return { dmg: flat(/造成(\d+)点伤害/), cp: +1, note: '固定伤害 + 瘫痪' };
    case 'Garrote':           // 绞喉
      return { dmg: (flat(/总计(\d+)点伤害/) + ap * 0.21) * opp, cp: +1, note: '总 DoT（含 AP 系数近似 0.21）' };
    case 'Eviscerate': {      // 刺骨
      const cp = Math.max(1, Math.min(5, cpNow || 1));
      const mm = t.match(new RegExp(cp + '点：\\s*(\\d+)-(\\d+)点伤害'));
      const base = mm ? (Number(mm[1]) + Number(mm[2])) / 2 : 0;
      if (!base) return null;
      return { dmg: (base + ap * cp * 0.01) * (1 + m.eviscDmg) * agg, cp: -cp, note: `${cp} 连击点基础伤害 + AP 加成（近似）` + (m.eviscDmg ? ` ×致命一击${Math.round(m.eviscDmg*100)}%` : '') };
    }
    case 'Rupture': {         // 割裂
      const cp = Math.max(1, Math.min(5, cpNow || 1));
      const mm = t.match(new RegExp(cp + '点：\\s*(\\d+)点伤害，持续(\\d+)秒'));
      if (!mm) return null;
      return { dmg: (Number(mm[1]) + ap * 0.024 * cp) * (1 + m.ruptureDmg), cp: -cp, note: `${cp} 连击点 DoT 总量（含 AP 系数近似 0.024/CP）` + (m.ruptureDmg ? ` ×锯齿利刃${Math.round(m.ruptureDmg*100)}%` : '') };
    }
    case 'Slice and Dice': {  // 切割
      const cp = Math.max(1, Math.min(5, cpNow || 1));
      const mm = t.match(new RegExp(cp + '点：\\s*(\\d+)秒'));
      const dur = (mm ? Number(mm[1]) : 9) * (1 + m.sndDur);
      return { dmg: 0, cp: -cp, buff: { sndDur: dur }, note: `攻速 +30%，持续 ${Math.round(dur)} 秒` };
    }
    case 'Expose Armor': {    // 破甲
      const cp = Math.max(1, Math.min(5, cpNow || 1));
      return { dmg: 0, cp: -cp, note: `破甲 ${cp*450} 点，持续 30 秒`, buff: { eaArmor: cp * 450, eaDur: 30 } };
    }
    case 'Kidney Shot': {     // 肾击
      const cp = Math.max(1, Math.min(5, cpNow || 1));
      return { dmg: 0, cp: -cp, note: `眩晕 ${[0,2,3,4,5,6][cp]} 秒` };
    }
    case 'Death Mark': {      // 死亡印记（伤害延迟 6 秒结算，此处不计即时伤害）
      const cp = Math.max(1, Math.min(5, cpNow || 1));
      const mm = t.match(new RegExp(cp + '点：\\s*储存(\\d+)%伤害.*?上限为\\((\\d+(?:\\.\\d+)?)\\+攻击强度的(\\d+(?:\\.\\d+)?)%\\)'));
      const storePct = mm ? Number(mm[1]) : cp * 12;
      const capBase = mm ? Number(mm[2]) : 401;
      const capApPct = mm ? Number(mm[3]) : 4;
      const cap = capBase + ap * capApPct / 100;
      return { dmg: 0, cp: -cp, buff: { deathMark: { storePct, cap, until: null } },
               note: `储存 ${storePct}% 伤害（上限 ${Math.round(cap)}，绞喉/割裂储存 ×2），6 秒后爆发` };
    }
    case 'Cheap Shot':        // 偷袭
      return { dmg: 0, cp: +2, note: '眩晕 4 秒（需潜行）' };
    case 'Premeditation':     // 预谋
      return { dmg: 0, cp: +2, note: '预谋 +2 连击点（需潜行，20 秒内使用）' };
    case 'Sap':               // 闷棍
      return { dmg: 0, cp: 0, note: '瘫痪 45 秒（需潜行，非战斗人形）' };
    case 'Adrenaline Rush':   // 冲动
      return { dmg: 0, cp: 0, buff: { ar: 15 }, note: '15 秒内能量回复翻倍' };
    case 'Blade Flurry':      // 剑刃乱舞
      return { dmg: 0, cp: 0, buff: { bf: 15 }, note: '攻速 +20%，15 秒' };
    case 'Cold Blood':        // 冷血
      return { dmg: 0, cp: 0, buff: { cb: 1 }, note: '下一个攻击技能 100% 暴击' };
    case 'Evasion': case 'Sprint': case 'Vanish': case 'Preparation': case 'Stealth':
      return { dmg: 0, cp: 0, note: '功能性技能' };
    default:
      return { dmg: 0, cp: 0, note: '非伤害技能' };
  }
}

/* ============================================================
 * 控制效果表（Forever 1.60.1.71139 技能文本）
 * ============================================================ */
const CC_TABLE = {
  'Cheap Shot':  { type: 'stun',  label: '昏迷', fallback: 4,  re: /使目标昏迷(\d+)秒/ },
  'Kidney Shot': { type: 'stun',  label: '昏迷', perCp: [0, 2, 3, 4, 5, 6], re: /(\d)点：\s*(\d+)秒/ },
  'Gouge':       { type: 'incap', label: '瘫痪', fallback: 4,  re: /瘫痪(\d+)秒/ },
  'Sap':         { type: 'incap', label: '瘫痪', fallback: 45, re: /最多持续(\d+)秒/ },
  'Blind':       { type: 'blind', label: '致盲', fallback: 10, re: /持续最多(\d+)秒/ },
};
/* 伤害会打断的控制（昏迷除外） */
const CC_BREAKABLE = { incap: true, blind: true };

/** 计算某次施放的控制效果；无控制返回 null */
function ccInfo(en, rank, cpNow) {
  const c = CC_TABLE[en];
  if (!c) return null;
  let dur = null;
  const t = rank?.text || '';
  if (c.perCp) {
    const cp = Math.max(1, Math.min(5, cpNow || 1));
    dur = c.perCp[cp] ?? c.perCp[1];
    const m = t.match(new RegExp(cp + '点：\\s*(\\d+)秒'));
    if (m) dur = Number(m[1]);
  } else if (c.re) {
    const m = t.match(c.re);
    if (m) dur = Number(m[1]);
  }
  if (dur == null) dur = c.fallback;
  return { type: c.type, label: c.label, dur, breakable: !!CC_BREAKABLE[c.type] };
}

/** 速效毒药：按角色等级取最高级别（速效毒药 I~VI 为独立条目） */
function bestInstantPoison(level, ap) {
  const family = ABILITIES.filter(a => /^Instant Poison/.test(a.en) && a.level != null);
  const learned = family.filter(a => a.level <= level).sort((a, b) => b.level - a.level);
  const s = learned[0];
  if (!s) return 0;
  const r = bestRank(s, level) || s.ranks[s.ranks.length - 1];
  const m = (r?.text || '').match(/造成(\d+)到(\d+)点自然伤害/);
  // 1.60.1.71309：速效毒药获得攻击强度 1% 的加成
  return m ? (Number(m[1]) + Number(m[2])) / 2 + (ap || 0) * 0.01 : 0;
}

/* ============================================================
 * 内置时间轴示例（时间轴预设，英文技能名 + 施放秒数）
 * 默认环境：60 级、回能 10/秒、满能量起手、蓄势待发减耗
 * ============================================================ */
const PRESET_COMBOS = [
  {
    id: 'p1', cat: '控制 + 爆发 · 无长CD',
    name: '偷袭鬼魅 · 伏击肾击 · 刺骨',
    desc: '偷袭起手，鬼魅打击获得闪避并让下一伏击免潜行，接伏击爆发；肾击续控、凿击再控，刺击回能，刺骨收尾。',
    talents: '鬼魅打击 / 肾击 / 凿击 / 刺击（需主手匕首）',
    casts: { 0:'Cheap Shot', 1:'Ghostly Strike', 5:'Ambush', 8:'Kidney Shot', 9:'Shank', 10:'Gouge', 14:'Hemorrhage', 17:'Eviscerate', 19:'Shank', 21:'Ghostly Strike', 25:'Ambush', 29:'Eviscerate' },
  },
  {
    id: 'p2', cat: '控制 + 爆发 · 可加长CD',
    name: '预谋偷袭 · 冷血鬼魅 · 消失再开',
    desc: '预谋预置连击点，偷袭控场，冷血鬼魅打击+伏击爆发，肾击续控；消失后二次偷袭再开一套。',
    talents: '预谋 / 冷血 / 鬼魅打击 / 肾击 / 消失（需主手匕首）',
    casts: { 0:'Premeditation', 1:'Cheap Shot', 2:'Cold Blood', 3:'Ghostly Strike', 7:'Ambush', 10:'Kidney Shot', 11:'Shank', 12:'Hemorrhage', 15:'Eviscerate', 16:'Vanish', 21:'Cheap Shot', 25:'Gouge', 26:'Shank', 27:'Hemorrhage' },
  },
  {
    id: 'p3', cat: '纯爆发 · 无长CD',
    name: '鬼魅伏击 · 背刺割裂 · 刺骨',
    desc: '鬼魅打击接伏击爆发，背刺/出血攒点，割裂续流血，刺击回能，刺骨收尾。不求控制、无长CD。',
    talents: '鬼魅打击 / 割裂（需主手匕首）',
    casts: { 0:'Ghostly Strike', 1:'Ambush', 2:'Shank', 3:'Hemorrhage', 7:'Backstab', 9:'Rupture', 12:'Shank', 13:'Hemorrhage', 17:'Backstab', 20:'Eviscerate', 22:'Shank', 23:'Ghostly Strike', 27:'Garrote' },
  },
  {
    id: 'p4', cat: '纯爆发 · 可加长CD',
    name: '预谋冷血 · 鬼魅伏击 · 死亡印记',
    desc: '预谋+冷血，鬼魅打击+伏击爆发，背刺攒点，死亡印记储存伤害，绞喉续流血。不求控制。',
    talents: '预谋 / 冷血 / 鬼魅打击 / 死亡印记（需主手匕首）',
    casts: { 0:'Premeditation', 1:'Cold Blood', 2:'Ghostly Strike', 3:'Ambush', 8:'Backstab', 11:'Death Mark', 12:'Shank', 13:'Hemorrhage', 18:'Backstab', 22:'Eviscerate', 23:'Shank', 24:'Ghostly Strike', 29:'Garrote' },
  },
];
