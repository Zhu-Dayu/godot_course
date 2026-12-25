/* 内置课程数据：由课程 TXT 生成，可直接替换本文件。 */
window.COURSES = [
 {
  "id": "B01",
  "title": "读取数据",
  "series": "B 零件课",
  "stage": "2D",
  "category": "数据操作",
  "lesson_no": 1,
  "tags": [
   "读数据",
   "变量",
   "字典",
   "数组",
   "节点属性",
   "默认值"
  ],
  "summary": "从变量、字典、数组、节点属性里取值，取不到时给默认值",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n场景里有一个 Label，脚本从变量、字典、数组里各取一个值，打印出来并写进 Label。\n这一课只弄懂一件事：读数据永远是「去哪取、用什么名字取、取不到怎么办」三个问题。\n\n## 要建什么\n新建场景 read_demo.tscn，根节点用 Node，下面加一个 Label 改名 Info。\n脚本 read_demo.gd 挂在根节点上。\n\n## 完整代码\n```gdscript\nextends Node\n\n@onready var info: Label = $Info  # 按路径取到子节点，等它进场景树后才取\n\nvar hp: int = 30  # 变量：内存里一个有名字的格子\nvar stats: Dictionary = {\"hp\": 30, \"mp\": 10}  # 字典：一串「名字 -> 值」\nvar bag: Array = [\"剑\", \"药\", \"石头\"]  # 数组：一串按顺序排的值\n\nfunc _ready() -> void:\n    print(hp)  # 直接读变量\n    print(stats[\"hp\"])  # 按键读字典，键写错会直接报错\n    print(stats.get(\"atk\", 0))  # 带默认值读，键不存在就返回 0，不崩\n    print(bag[0])  # 按下标读数组，下标从 0 开始\n    print(bag.size())  # 数组长度，这里是 3\n    info.text = \"血量 %d，背包 %d 件\" % [hp, bag.size()]  # 读出来拼成一句话\n```\n\n## 逐行拆解\n- var hp: int = 30 —— 变量是最简单的存值方式，一个名字对一个值。不写类型也能跑，但类型写错时，错误会跑到很远的地方才爆。\n- stats[\"hp\"] —— 方括号里放键名，按名字取值。键写错（比如多了空格）直接报 Invalid access，游戏停下。\n- stats.get(\"atk\", 0) —— 同样按名字取，但取不到时返回你给的默认值。换成 stats[\"atk\"] 就会崩，因为字典里没有 atk。\n- bag[0] —— 数组按下标取，第一个是 0 不是 1。写 bag[3] 越界报错；写 bag[-1] 在 Godot 里能取到最后一个。\n- $Info —— 按节点路径取子节点，等价于 get_node(\"Info\")。路径写错时 @onready 那一行就报错，整个脚本不执行。\n\n## 三个动手实验\n- 把 stats[\"hp\"] 改成 stats[\"hp \"]（多一个空格），运行看报什么错，记住这个错误长什么样。\n- 把 stats.get(\"atk\", 0) 的默认值改成 99，看输出变成 99；再改成 stats[\"atk\"] 看它崩。\n- 把 bag[0] 改成 bag[2]，再改成 bag[3]，体会「下标从 0 开始」和「越界」的区别。\n\n## 一句话记住\n读数据先问三句：东西存在哪、用什么名字或下标、取不到怎么办。\n\n## 常见错误\n- 字典键名打错：多一个空格、大小写不同，都会取不到。\n- 数组下标从 1 开始数，结果少读一项或者直接越界。\n- 在 _ready 之前就用 @onready 变量，拿到的是 null。\n\n## 它在完整功能里的位置\n功能3 背包读物品数量、功能10 装备读耐久，用的就是这一课的三招。\n"
 },
 {
  "id": "B02",
  "title": "写入与类型",
  "series": "B 零件课",
  "stage": "2D",
  "category": "数据操作",
  "lesson_no": 2,
  "tags": [
   "写入",
   "赋值",
   "int",
   "float",
   "String",
   "类型标注"
  ],
  "summary": "给变量写值、改值、算出新值；搞懂 int 和 float 不能随便混",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n给三个不同类型的变量写值，看哪些能自动转、哪些必须手动转。代码点：类型标注防的是「把小数塞进整数」这类错。\n\n## 要建什么\n新建脚本 type_demo.gd 挂在任意 Node 上，运行看输出。\n\n## 完整代码\n```gdscript\nextends Node\n\nvar hp: int = 30  # 整数：血量、金币、数量\nvar speed: float = 220.5  # 浮点：速度、时间、比例\nvar title: String = \"勇者\"  # 字符串：名字、台词\n\nfunc _ready() -> void:\n    hp = 25  # 覆盖写\n    hp += 5  # 累加写，等于 hp = hp + 5\n    hp -= 3  # 累减\n    speed = 220  # 整数写进浮点，自动变成 220.0\n    hp = int(20.7)  # 浮点转整数必须显式转，结果是 20（直接截断）\n    speed = float(hp)  # 反过来也要显式转\n    title = title + \"，等级 \" + str(hp)  # 数字拼字符串必须 str()\n    print(hp, \" / \", speed, \" / \", title)\n```\n\n## 逐行拆解\n- hp += 5 —— 累加写法，等价于 hp = hp + 5，但少写一遍变量名。\n- speed = 220 —— 整数给浮点会自动转成 220.0，不报错。\n- hp = int(20.7) —— 浮点给整数不会自动转，直接赋会报错，必须 int()，而且是截断不是四舍五入。\n- str(hp) —— 数字和字符串拼接必须转，否则报错。\n- 类型标注 —— int 变量塞 20.7 会当场报错，比运行到一半才崩好查。\n\n## 三个动手实验\n- 把 hp = int(20.7) 改成 hp = 20.7，看报什么错。\n- 用 round(20.7) 和 int(20.7) 各打一次，看差别。\n- 把 title 改成 int 类型却塞字符串，看编译器怎么提示。\n\n## 一句话记住\n整数不接小数、数字不接字符串，想混就先 int()、float()、str()。\n\n## 常见错误\n- 血量用 float 存，界面显示 29.999999。\n- 拼字符串忘了 str()，直接报错。\n- 用 int() 当四舍五入，金币越算越少。\n\n## 它在完整功能里的位置\n所有功能的数值都靠这一课：血量整数、速度浮点、显示拼字符串。\n"
 },
 {
  "id": "B03",
  "title": "判断与提前返回",
  "series": "B 零件课",
  "stage": "2D",
  "category": "数据操作",
  "lesson_no": 3,
  "tags": [
   "if",
   "提前返回",
   "嵌套",
   "卫语句"
  ],
  "summary": "用提前返回把三层嵌套拍平，代码从上往下一路读得通",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n写一个「能不能攻击」的判断：活着、有目标、冷却好了才能打。代码点：不满足就先 return，别一层层 if 套下去。\n\n## 要建什么\n新建脚本 check_demo.gd，挂在任意 Node，改几个变量试结果。\n\n## 完整代码\n```gdscript\nextends Node\n\nvar health: int = 0\nvar target = null\nvar cooldown: float = 0.0\n\nfunc can_attack() -> bool:\n    if health <= 0:\n        return false  # 死了，直接否，不用往下看\n    if target == null:\n        return false  # 没目标，否\n    if cooldown > 0.0:\n        return false  # 还在冷却，否\n    return true  # 三道门都过了才允许\n\nfunc attack() -> void:\n    if not can_attack():\n        print(\"打不了\")\n        return  # 早退，后面不用再判一遍\n    print(\"打！\")\n    cooldown = 1.0\n\nfunc _ready() -> void:\n    attack()\n    health = 10\n    target = self\n    attack()\n```\n\n## 逐行拆解\n- 每个条件一句 return —— 一层一个条件，读的时候像过安检。\n- 不用 else —— 提前返回之后，后面的代码天然就是「else」。\n- can_attack 抽成函数 —— 界面要显示「能不能打」时直接复用，不用复制条件。\n- attack 里再判一次 —— 外面调的人可能没判，入口自己把关最稳。\n\n## 三个动手实验\n- 把这三个条件改成一个 if 用 and 连起来，比较可读性。\n- 删掉 attack 里的判断，直接调，看会不会在冷却中打出去。\n- 加第四个条件（蓝量够），看代码是不是还一行一条。\n\n## 一句话记住\n条件不满足就 return，让正常路径留在最外层，嵌套自然消失。\n\n## 常见错误\n- 四层 if 嵌套，花括号对不上。\n- 判断和副作用写在一起，改条件时改坏逻辑。\n- 同一个条件在三个地方各判一遍，迟早不一致。\n\n## 它在完整功能里的位置\n功能7 的施放、功能8 的购买、功能10 的强化，全是这种「多条件过关」写法。\n"
 },
 {
  "id": "B04",
  "title": "数组增删查改",
  "series": "B 零件课",
  "stage": "2D",
  "category": "数据操作",
  "lesson_no": 4,
  "tags": [
   "数组",
   "append",
   "erase",
   "has",
   "size",
   "下标"
  ],
  "summary": "往数组里加、删、查、按序取，搞懂下标从 0 开始和越界",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n用一个「背包数组」练四件事：加一件、删一件、查有没有、取第几件。代码点：数组操作都会改长度，边遍历边删最容易出错。\n\n## 要建什么\n新建脚本 array_demo.gd，挂在任意 Node。\n\n## 完整代码\n```gdscript\nextends Node\n\nvar bag: Array = [\"剑\", \"药\"]  # 有序的一串值\n\nfunc _ready() -> void:\n    bag.append(\"石头\")  # 加到末尾\n    bag.append(\"钥匙\")\n    print(\"数量：\", bag.size())  # 4\n    print(\"第一件：\", bag[0])  # 下标从 0 开始\n    print(\"最后一件：\", bag[bag.size() - 1])  # 最后一件要自己算\n    print(\"有没有药：\", bag.has(\"药\"))\n    var i := bag.find(\"石头\")  # 找不到返回 -1\n    if i != -1:\n        bag.remove_at(i)  # 按下标删，稳\n    bag.erase(\"药\")  # 按值删，重复值会全删掉\n    print(\"删完：\", bag)\n```\n\n## 逐行拆解\n- append —— 加到末尾，最常用的加法。\n- size() —— 长度是「个数」，最大下标是 size-1。\n- bag[-1] —— GDScript 支持负数下标取倒数，但新手容易算错，建议用 size-1。\n- find 返回 -1 —— 找不到时不是 null，判 -1 才对。\n- remove_at / erase —— 一个按位置删，一个按值删；按值删会删掉所有相同项。\n\n## 三个动手实验\n- 把 bag[0] 改成 bag[4]（越界），看报什么错。\n- 用 erase 删一个出现两次的值，看是不是都删了。\n- 在 for 循环里边遍历边 erase，看有没有跳项。\n\n## 一句话记住\n数组下标从 0 数，长度是 size，找东西用 find 判 -1，删东西优先按位置。\n\n## 常见错误\n- 把 size 当最大下标，永远越界。\n- 找不到时判 null，结果 -1 被当成有。\n- 遍历中删元素，漏掉下一项。\n\n## 它在完整功能里的位置\n功能3 的背包、功能7 的技能槽、功能8 的商品列表，全是数组操作。\n"
 },
 {
  "id": "B05",
  "title": "遍历与查找",
  "series": "B 零件课",
  "stage": "2D",
  "category": "数据操作",
  "lesson_no": 5,
  "tags": [
   "遍历",
   "查找",
   "分组",
   "get_children",
   "for",
   "元数据"
  ],
  "summary": "先定查找范围（分组、子节点、按名字），再用 for 一条条过，取每个节点的数据",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n场景里散着三颗宝石，脚本一次性把它们找出来，算出总价值并打印。\n这一课只弄懂一件事：找东西先选范围（全场景用分组、自己的用 get_children、按名字用 find_child），再遍历，最后取数据。\n\n## 要建什么\n新建场景 scan_demo.tscn，根节点 Node2D，下面随便放三个 Node2D 当宝石。\n三颗都加进分组 gem（节点面板上的 Groups 标签），每颗在检查器底部的 Metadata 里加一个 value，分别填 3、5、9。\n脚本挂在根节点上。\n\n## 完整代码\n```gdscript\nextends Node2D\n\nfunc _ready() -> void:\n    var gems: Array = get_tree().get_nodes_in_group(\"gem\")  # 全场景按分组一次拿完\n    var total: int = 0  # 累加器，从 0 开始\n    for gem in gems:  # 遍历：gem 是这一轮拿到的那个节点\n        total += int(gem.get_meta(\"value\", 1))  # 读它身上的自定义数据，没有就算 1\n    print(\"宝石 %d 颗，总价值 %d\" % [gems.size(), total])\n\n    for child in get_children():  # 只过自己的直接子节点\n        print(\"直接子节点：\", child.name)\n```\n\n## 逐行拆解\n- get_nodes_in_group(\"gem\") —— 按分组找，范围是整个场景树，不管隔了几层。分组名写错（大小写不同）会拿到空数组，不报错，只是数量是 0。\n- var total: int = 0 —— 累加前必须先给初值。不初始化就 += 会报变量未赋值。\n- for gem in gems —— for 把数组里的元素一个个交给你，循环体里 gem 就是当前那个。循环里改数组长度会让遍历跳项。\n- gem.get_meta(\"value\", 1) —— 读节点上挂的自定义数据，第二个参数是默认值。用 gem.get_meta(\"value\") 且没挂数据时会返回 null，转 int 就崩。\n- get_children() —— 只找直接子节点，不进孙子辈。宝石放在别的节点下面时就找不到，这是最常见的「明明有却拿不到」。\n\n## 三个动手实验\n- 给第二颗宝石的 value 改成 50，看总价值变了没有。\n- 把分组名改成 \"Gem\"（大写 G），运行看输出是不是 0 颗——体会「找不到也不报错」这种安静失败。\n- 把其中一颗宝石拖到另一个空节点下面，再对比 get_nodes_in_group 和 get_children 的结果。\n\n## 一句话记住\n找东西先定范围，找到再遍历，遍历时取数据。\n\n## 常见错误\n- 分组忘记加，或者名字大小写不一致。\n- 用 get_children 却想拿孙子节点。\n- 遍历时顺手增删数组元素，导致跳项或越界。\n\n## 它在完整功能里的位置\n功能6 怪物找最近的玩家、功能5 任务统计杀了几只、功能11 成就统计收集品，全是这一课的组合。\n"
 },
 {
  "id": "B06",
  "title": "向量入门",
  "series": "B 零件课",
  "stage": "2D",
  "category": "数学与坐标",
  "lesson_no": 6,
  "tags": [
   "向量",
   "Vector2",
   "长度",
   "归一化",
   "delta",
   "位移"
  ],
  "summary": "用向量减法算方向、用长度算距离、归一化后乘速度乘 delta 变成位移",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n让一个图标追着鼠标跑：算出「从自己指向鼠标」的方向，按固定速度移动过去。\n这一课只弄懂一件事：向量减法给方向，长度给距离，归一化去掉长度，乘速度乘 delta 才变成「这一帧走多远」。\n\n## 要建什么\n新建场景 vector_demo.tscn，根节点 Node2D，下面加一个 Sprite2D 改名 Marker，随便给一张小图（没有图就先放一个 ColorRect 也行）。\n脚本挂在 Marker 上。\n\n## 完整代码\n```gdscript\nextends Sprite2D\n\n@export var move_speed: float = 200.0  # 每秒移动多少像素，导出后能在检查器里调\n\nfunc _process(delta: float) -> void:\n    var to_mouse: Vector2 = get_global_mouse_position() - global_position  # 指向鼠标的向量\n    var distance: float = to_mouse.length()  # 两点之间的距离（像素）\n    if distance < 4.0:  # 已经贴上了，别原地抖\n        return\n    var direction: Vector2 = to_mouse / distance  # 除以长度=归一化，只留方向\n    global_position += direction * move_speed * delta  # 方向 × 速度 × 这一帧的时间\n```\n\n## 逐行拆解\n- 鼠标位置 - 自己位置 —— 向量减法：终点减起点，得到「从起点指向终点」的向量。反过来减就是背离鼠标，越跑越远。\n- to_mouse.length() —— 长度就是勾股定理，根号下 x 平方加 y 平方。不判距离的话，会围着鼠标来回抖。\n- to_mouse / distance —— 除以自己的长度，得到长度恒为 1 的单位向量。不除这一下，鼠标越远跑得越快，因为还带着距离。\n- * move_speed —— 把单位向量放大成「每秒走多少像素」。漏乘就变成每秒 1 像素，慢到看不见。\n- * delta —— 把「每秒」换算成「这一帧」，帧率变了速度也不变。漏乘 delta，高帧率机器上会明显更快。\n\n## 三个动手实验\n- 把 if distance < 4.0 改成 < 100.0，看它提前停下——这就是「到达判定」的雏形。\n- 把 to_mouse / distance 改成 to_mouse，看移动速度随鼠标距离暴涨暴跌。\n- 把 move_speed 改成 20，再从检查器里改成 800，体会「导出变量」为什么比写死好。\n\n## 一句话记住\n向量减法得方向，长度得距离，归一化去长度，乘速度乘 delta 才成位移。\n\n## 常见错误\n- 忘了归一化，导致速度随距离变化。\n- 用 position 代替 global_position，节点有父级时位置会偏。\n- 在 _process 里用固定数值而不乘 delta，帧率一高就跑得飞快。\n\n## 它在完整功能里的位置\n功能2 的 A02、A03 两课就是这个；功能9 对话选项目标、功能6 怪物追击也都在用它。\n"
 },
 {
  "id": "B07",
  "title": "随机与权重",
  "series": "B 零件课",
  "stage": "2D",
  "category": "数据操作",
  "lesson_no": 7,
  "tags": [
   "随机",
   "randi_range",
   "randf",
   "权重",
   "掉落"
  ],
  "summary": "抽一个随机结果，并且让稀有物品真的稀有",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n从掉落表里抽一件东西，普通的多、稀有的少。代码点：等概率用 randi_range，不等概率用权重累加。\n\n## 要建什么\n新建脚本 loot_demo.gd，挂在任意 Node。\n\n## 完整代码\n```gdscript\nextends Node\n\nvar table: Array = [\n    {\"id\": \"stone\", \"weight\": 60},   # 60% 概率\n    {\"id\": \"potion\", \"weight\": 30},  # 30%\n    {\"id\": \"sword\", \"weight\": 10},   # 10%\n]\n\nfunc roll_once() -> String:\n    var total := 0\n    for row in table:\n        total += int(row[\"weight\"])  # 先算权重总和\n    var pick := randi_range(1, total)  # 1 到总和之间抽一个整数\n    var acc := 0\n    for row in table:\n        acc += int(row[\"weight\"])  # 累加，看落在哪一段\n        if pick <= acc:\n            return row[\"id\"]  # 落在这一段就返回\n    return table[table.size() - 1][\"id\"]  # 兜底，理论上到不了\n\nfunc _ready() -> void:\n    for i in 10:\n        print(roll_once())</p>\n```\n\n## 逐行拆解\n- weight —— 权重是「相对比例」，不必加起来等于 100。\n- randi_range(1, total) —— 闭区间，包含两端。\n- 累加比较 —— 每件物品占一段区间，抽到哪个数就落在哪段。\n- 兜底 return —— 浮点误差或数据错误时不至于返回空。\n\n## 三个动手实验\n- 把权重改成 1、1、1，看是不是大约各三分之一。\n- 连抽 1000 次统计次数，看分布跟权重是否吻合。\n- 加一个「保底」：连续 20 次没出稀有，下一次强制给。\n\n## 一句话记住\n等概率用 randi_range，不等概率用权重累加，抽一次只用一个随机数。\n\n## 常见错误\n- 每次判断都重新抽一次随机数，概率全乱。\n- 权重写成小数却用 randi_range，永远抽不到。\n- 忘了兜底，数据有误时返回空字符串。\n\n## 它在完整功能里的位置\n功能6 的怪物掉落、功能8 的商店补货、功能7 的暴击判定都靠这一课。\n"
 },
 {
  "id": "B08",
  "title": "函数与参数",
  "series": "B 零件课",
  "stage": "2D",
  "category": "数据操作",
  "lesson_no": 8,
  "tags": [
   "函数",
   "参数",
   "默认值",
   "返回值"
  ],
  "summary": "把一段逻辑收成函数，用参数喂数据，用返回值拿结果",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n写三个小函数：算伤害、算距离、判能不能买。代码点：函数只做一件事，参数是输入，返回值是输出。\n\n## 要建什么\n新建脚本 func_demo.gd，挂在任意 Node。\n\n## 完整代码\n```gdscript\nextends Node\n\nfunc calc_damage(base: int, bonus: int = 0, crit: bool = false) -> int:\n    var dmg := base + bonus  # 基础加加成\n    if crit:\n        dmg = int(dmg * 1.5)  # 暴击翻一点五倍\n    return dmg  # 把结果交回去\n\nfunc distance_between(a: Vector2, b: Vector2) -> float:\n    return (b - a).length()  # 一行就能说清，不用中间变量\n\nfunc can_buy(price: int, gold: int) -> bool:\n    return gold >= price  # 布尔函数直接返回表达式\n\nfunc _ready() -> void:\n    print(calc_damage(10))            # 10\n    print(calc_damage(10, 5))         # 15\n    print(calc_damage(10, 5, true))   # 22，截断后是 22\n    print(distance_between(Vector2.ZERO, Vector2(3, 4)))  # 5\n    print(can_buy(20, 15))            # false\n```\n\n## 逐行拆解\n- 默认值 —— 后两个参数可以不传，调用方少写就少错。\n- 返回类型 -> int —— 写清楚返回值类型，用错地方编译器会提醒。\n- 函数只做一件事 —— calc_damage 不算冷却、不管界面，纯粹算数。\n- 一行函数也值得抽 —— 名字说清了意图，读代码的人不用猜。\n\n## 三个动手实验\n- 把 crit 默认值改成 true，看调用结果变化。\n- 给 can_buy 加一个「打折」参数，算折后价。\n- 把 calc_damage 拆成「算基础伤害」和「算暴击」两个函数，比较可读性。\n\n## 一句话记住\n函数是给一段逻辑起名字：参数进、结果出、只干一件事。\n\n## 常见错误\n- 一个函数干五件事，改一处影响全部。\n- 参数顺序记混，调用时传错。\n- 该返回值却直接 print，别人拿不到结果。\n\n## 它在完整功能里的位置\n功能2 的 take_damage、功能7 的施放、功能10 的属性求和，全是函数拆分的产物。\n"
 },
 {
  "id": "B09",
  "title": "类与资源",
  "series": "B 零件课",
  "stage": "2D",
  "category": "数据操作",
  "lesson_no": 9,
  "tags": [
   "class_name",
   "Resource",
   "检查器",
   ".tres"
  ],
  "summary": "用 class_name 起一个自己的类型，用 Resource 把数据存成文件",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n做一个「怪物数据」类型，在检查器里填两份，脚本读出来。代码点：class_name 让类型可见，Resource 让数据能存成文件。\n\n## 要建什么\nmonster_data.gd（继承 Resource，class_name MonsterData）；文件系统右键 → 新建资源 → MonsterData，存成 slime.tres、wolf.tres。\n\n## 完整代码\n```gdscript\nextends Resource\nclass_name MonsterData  # 起名后，新建资源的下拉框里才有它\n\n@export var monster_id: String = \"\"\n@export var display_name: String = \"史莱姆\"\n@export var health: int = 10\n@export var speed: float = 60.0\n\nfunc is_boss() -> bool:\n    return health >= 500  # 资源里也能写小函数，但别放逻辑\n```\n\n```gdscript\nextends Node\n\nfunc _ready() -> void:\n    var data: MonsterData = load(\"res://data/slime.tres\")  # 读成自己定义的类型\n    print(data.display_name, \" 血量 \", data.health, \" 是不是 Boss：\", data.is_boss())\n```\n\n## 逐行拆解\n- class_name —— 没有它，检查器里新建资源只能选内置类型。\n- @export —— 每个字段可在检查器里填，填完存进 .tres。\n- load 指定类型 —— 拿到就能直接点字段，不用 get(\"health\")。\n- 资源里只放数据和极小函数 —— 行为逻辑留在怪物脚本里。\n\n## 三个动手实验\n- 建两份 .tres，改血量，看打印是否跟着变。\n- 把 class_name 删掉，重新打开新建资源菜单，看还能不能选到。\n- 在资源里加一个 print，看运行时会不会自己执行（不会，资源不是节点）。\n\n## 一句话记住\nResource 存数据、class_name 起类型、@export 填字段，三件套。\n\n## 常见错误\n- 用节点当数据模板，做掉落表时拿不到。\n- 资源里放 _process，永远不会跑。\n- .tres 存在 res:// 之外，导出后丢失。\n\n## 它在完整功能里的位置\n功能3 物品、功能5 任务、功能7 技能、功能10 装备，全用这一课的套路。\n"
 },
 {
  "id": "B10",
  "title": "信号",
  "series": "B 零件课",
  "stage": "2D",
  "category": "数据操作",
  "lesson_no": 10,
  "tags": [
   "signal",
   "emit",
   "connect",
   "参数"
  ],
  "summary": "自己定义一个信号，发出去，另一边接住并拿到参数",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n做一个「血量变了」的信号，血量下降时发出去，界面接着显示。代码点：信号带参数，接收函数的参数必须对得上。\n\n## 要建什么\n新建脚本 hp_demo.gd，挂在任意 Node，再挂一个监听脚本或直接在同一个脚本里连。\n\n## 完整代码\n```gdscript\nextends Node\n\nsignal hp_changed(current: int, maximum: int)  # 定义信号和参数\nsignal died  # 不带参数的信号也可以\n\nvar health: int = 30\nvar max_health: int = 30\n\nfunc _ready() -> void:\n    hp_changed.connect(_on_hp_changed)  # 自己发自己收，演示用\n    died.connect(_on_died)\n    take_damage(12)\n\nfunc take_damage(amount: int) -> void:\n    health = maxi(0, health - amount)\n    hp_changed.emit(health, max_health)  # 发出去，带两个参数\n    if health == 0:\n        died.emit()  # 不带参数\n\nfunc _on_hp_changed(current: int, maximum: int) -> void:\n    print(\"血条：\", current, \"/\", maximum)\n\nfunc _on_died() -> void:\n    print(\"死了\")\n```\n\n## 逐行拆解\n- signal 定义 —— 参数类型写清楚，接收方照着写。\n- connect(函数名) —— 不带括号，传的是函数本身。\n- emit(参数) —— 发的时候参数必须跟定义一致。\n- 信号不解耦「谁发谁收」—— 发送方不知道有几个人在听。\n\n## 三个动手实验\n- 把接收函数改成只收一个参数，看连接时报什么错。\n- 连两个不同的接收函数，看是不是都执行。\n- 把 emit 放在 take_damage 之外，看顺序有没有影响。\n\n## 一句话记住\n信号三件套：定义（带参数）、emit 发出、connect 接住，参数必须对齐。\n\n## 常见错误\n- connect 里写了括号，变成立即调用。\n- 参数个数不一致，连接失败。\n- 在发送方直接调用接收函数，等于没用信号。\n\n## 它在完整功能里的位置\n功能3 的背包变化、功能8 的金币变化、功能10 的装备变化，都靠这一课。\n"
 },
 {
  "id": "B11",
  "title": "时间与帧",
  "series": "B 零件课",
  "stage": "2D",
  "category": "数据操作",
  "lesson_no": 11,
  "tags": [
   "delta",
   "Timer",
   "await",
   "计时"
  ],
  "summary": "三种计时方式：delta 累加、Timer 节点、await 等一下",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n用三种方式各做一次「2 秒后发生」。代码点：delta 适合连续变化，Timer 适合一次性事件，await 适合临时等待。\n\n## 要建什么\n新建脚本 time_demo.gd，挂在任意 Node。\n\n## 完整代码\n```gdscript\nextends Node\n\nvar elapsed: float = 0.0\nvar timer: Timer\n\nfunc _ready() -> void:\n    timer = Timer.new()  # 代码创建计时器\n    timer.wait_time = 2.0\n    timer.one_shot = true  # 只触发一次\n    timer.timeout.connect(_on_timeout)\n    add_child(timer)\n    timer.start()\n    _wait_example()\n\nfunc _process(delta: float) -> void:\n    elapsed += delta  # 累加真实时间\n    if elapsed >= 2.0:\n        elapsed = -999.0  # 只打一次\n        print(\"方式一：delta 累加到了 2 秒\")\n\nfunc _on_timeout() -> void:\n    print(\"方式二：Timer 到点了\")\n\nfunc _wait_example() -> void:\n    await get_tree().create_timer(2.0).timeout  # 等两秒，不阻塞画面\n    print(\"方式三：await 等完了\")\n```\n\n## 逐行拆解\n- delta 累加 —— 每帧给一点，适合冷却、回蓝、渐变这类连续变化。\n- Timer 节点 —— 一次性事件用它，能暂停、能重置、能复用。\n- await create_timer —— 只等一次时最省事，但节点被删掉后回调可能落空。\n- 别用 sleep —— 会卡住整个线程，画面直接冻。\n\n## 三个动手实验\n- 把 three 种方式同时跑，看三种输出顺序。\n- 把 timer.one_shot 改成 false，看会不会重复触发。\n- 在 await 期间把节点 queue_free，看会不会报错。\n\n## 一句话记住\n连续变化用 delta，一次性用 Timer，临时等一下就 await。\n\n## 常见错误\n- 用 delta 做一次性事件，忘了关标记，每秒触发一次。\n- Timer 忘了 add_child，永远不会走。\n- 用 sleep 做等待，游戏卡死。\n\n## 它在完整功能里的位置\n功能6 的攻击冷却、功能7 的施法、功能1 的暂停，全靠这一课。\n"
 },
 {
  "id": "B12",
  "title": "空值与时机",
  "series": "B 零件课",
  "stage": "2D",
  "category": "数据操作",
  "lesson_no": 12,
  "tags": [
   "null",
   "@onready",
   "get_node_or_null",
   "is_instance_valid"
  ],
  "summary": "分清「还没准备好」和「真的没有」，少踩空实例的坑",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n安全地拿到一个可能不存在的节点，并在拿到前判断。代码点：@onready 的时机、get_node_or_null 的返回、is_instance_valid 的用途。\n\n## 要建什么\n新建场景 null_demo.tscn：根节点 Node，下面放一个 Label 叫 Tip，不放 Enemy。\n脚本挂根节点。\n\n## 完整代码\n```gdscript\nextends Node\n\n@onready var tip: Label = $Tip  # 节点一定存在时这么写，最省事\n@onready var enemy = get_node_or_null(\"Enemy\")  # 可能不存在时这么写\n\nfunc _ready() -> void:\n    print(\"Tip 拿到了吗：\", tip != null)\n    print(\"Enemy 拿到了吗：\", enemy != null)  # 打印 false，但不报错\n    if enemy != null:\n        enemy.take_damage(10)  # 判过再用\n    var maybe := get_node_or_null(\"/root/GameManager\")\n    if is_instance_valid(maybe):  # 对象可能已经被释放\n        print(\"全局管理器还在\")\n```\n\n## 逐行拆解\n- @onready —— 等节点进树才赋值，所以不能在上面几行就用。\n- get_node_or_null —— 找不到返回 null 而不是报错，适合可选节点。\n- 先判再用 —— null 上点方法就是「空实例」崩溃。\n- is_instance_valid —— 节点可能已经被 queue_free，判一下更安全。\n\n## 三个动手实验\n- 在 _ready 之前（比如成员变量初始化时）用 tip，看报什么错。\n- 把 get_node_or_null 换成 $Enemy，看报错差在哪。\n- 把一个节点 queue_free 后再用 is_instance_valid 判，看返回什么。\n\n## 一句话记住\n不一定存在的节点用 get_node_or_null，用之前先判 null，删过的用 is_instance_valid。\n\n## 常见错误\n- 用 $路径 取可选节点，一缺就崩。\n- _ready 之前用 @onready 变量，拿到 null。\n- 节点已释放还访问，报「previously freed」。\n\n## 它在完整功能里的位置\n功能6 找玩家、功能9 找 NPC、功能10 读存档里的装备，都要先判空。\n"
 },
 {
  "id": "A11",
  "title": "只做摄像机跟随",
  "series": "A 单点课",
  "stage": "2D",
  "category": "镜头与画面",
  "lesson_no": 11,
  "tags": [
   "摄像机",
   "Camera2D",
   "平滑",
   "跟随"
  ],
  "summary": "只做一件事：让镜头跟着角色走，而且不抖不硬拉",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n角色往右跑，镜头跟着平移，转身回头时镜头也平滑回去。代码点：镜头跟随要么靠 Camera2D 自带的平滑，要么自己插值。\n\n## 要建什么\n场景 camera_demo.tscn：Player（CharacterBody2D + Sprite2D + CollisionShape2D），下面挂 Camera2D 改名 Cam。脚本挂 Camera2D。\n\n## 完整代码\n```gdscript\nextends Camera2D\n\n@export var follow_speed: float = 8.0  # 数值越大跟得越紧\n\nvar target: Node2D = null\n\nfunc _ready() -> void:\n    var list := get_tree().get_nodes_in_group(\"player\")\n    if not list.is_empty():\n        target = list[0]\n    position_smoothing_enabled = true  # 也可以直接开自带平滑\n    position_smoothing_speed = follow_speed\n\nfunc _process(delta: float) -> void:\n    if target == null:\n        return\n    global_position = global_position.lerp(target.global_position, follow_speed * delta)  # 慢慢靠近\n```\n\n## 逐行拆解\n- 用 group 找角色 —— 镜头不该知道玩家节点路径。\n- position_smoothing —— 引擎自带的平滑，开了就不用自己 lerp。\n- lerp(目标, 比例) —— 每次移动「剩余距离」的一部分，越近越慢。\n- follow_speed * delta —— 比例跟帧率无关，60 帧和 144 帧手感一致。\n\n## 三个动手实验\n- 把 follow_speed 改成 1 和 30，感受跟随松紧。\n- 关掉自带平滑只留 lerp，再反过来，比较两种写法。\n- 给镜头加边界：limit_left / limit_right，别让镜头跑出地图。\n\n## 一句话记住\n镜头跟随 = 每帧朝目标插值一点点，比例乘 delta。\n\n## 常见错误\n- 直接 global_position = target.global_position，画面抖动。\n- 用 _physics_process 又开平滑，双重平滑变迟钝。\n- 没设镜头边界，跑到地图外一片黑。\n\n## 它在完整功能里的位置\n功能2 的角色控制里，镜头是标配；3D 部分 T02 还会讲一次相机跟随。\n"
 },
 {
  "id": "A12",
  "title": "只做对象池",
  "series": "A 单点课",
  "stage": "2D",
  "category": "性能与结构",
  "lesson_no": 12,
  "tags": [
   "对象池",
   "复用",
   "子弹",
   "性能"
  ],
  "summary": "只做一件事：子弹不反复新建删除，而是用完藏起来再拿出来用",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n连发 50 颗子弹，场景里节点数不涨。代码点：对象池就是「预先建好、隐藏、取出、归还」四步。\n\n## 要建什么\n游戏里随便一个会动的节点当子弹（Area2D 或 Sprite2D 都行）。脚本挂在一个管理节点上。\n\n## 完整代码\n```gdscript\nextends Node2D\n\n@export var bullet_scene: PackedScene\n@export var pool_size: int = 20\n\nvar _pool: Array[Node2D] = []  # 空闲的子弹\n\nfunc _ready() -> void:\n    for i in pool_size:  # 开局一次建好\n        var b := bullet_scene.instantiate()\n        add_child(b)\n        b.visible = false\n        b.process_mode = Node.PROCESS_MODE_DISABLED  # 藏起来就别跑逻辑\n        _pool.append(b)\n\nfunc spawn(pos: Vector2, dir: Vector2) -> void:\n    if _pool.is_empty():\n        return  # 池子空了就不发，或扩容\n    var b: Node2D = _pool.pop_back()  # 取一个\n    b.global_position = pos\n    b.visible = true\n    b.process_mode = Node.PROCESS_MODE_INHERIT  # 恢复逻辑\n    if b.has_method(\"launch\"):\n        b.launch(dir)  # 让它飞\n\nfunc recycle(b: Node2D) -> void:\n    b.visible = false\n    b.process_mode = Node.PROCESS_MODE_DISABLED\n    _pool.append(b)  # 用完还回来\n```\n\n## 逐行拆解\n- 预建 —— 开局一次性 instantiate，避免战斗时卡顿。\n- pop_back —— 从池子取最后一个，O(1)，比 remove_at(0) 快。\n- PROCESS_MODE_DISABLED —— 藏起来的子弹不再跑 _process，省性能。\n- recycle 而不是 queue_free —— 归还，不销毁。\n- has_method(\"launch\") —— 池子不关心子弹具体怎么飞。\n\n## 三个动手实验\n- 连发 30 次（池子 20），看没子弹时会怎样。\n- 把 recycle 换成 queue_free，看节点数会不会暴涨。\n- 加自动回收：飞出屏幕时调 recycle。\n\n## 一句话记住\n对象池四步：预建、隐藏、取出、归还；永远不要 queue_free。\n\n## 常见错误\n- 取出后忘了恢复 process_mode，子弹不动。\n- 归还时不重置位置和速度，下次出现在奇怪的地方。\n- 池子空了直接崩，没做判断。\n\n## 它在完整功能里的位置\n功能7 的弹道技能、功能6 的怪物、功能2 的伤害数字，都适合用对象池。\n"
 },
 {
  "id": "A13",
  "title": "只做血条",
  "series": "A 单点课",
  "stage": "2D",
  "category": "界面显示",
  "lesson_no": 13,
  "tags": [
   "血条",
   "ProgressBar",
   "信号",
   "平滑"
  ],
  "summary": "只做一件事：血量变了血条跟着变，掉血平滑过渡不瞬移",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n角色掉血，左上角血条缩短，而且是慢慢缩。代码点：血条是 ProgressBar，数值更新用插值做出「掉血动画」。\n\n## 要建什么\n场景 hp_ui.tscn：CanvasLayer → ProgressBar 改名 Bar（max_value 先设 100），脚本挂 CanvasLayer。角色挂一个 take_damage。\n\n## 完整代码\n```gdscript\nextends CanvasLayer\n\n@onready var bar: ProgressBar = $Bar\n\nvar _real_value: float = 100.0  # 真实血量\nvar _shown_value: float = 100.0  # 显示值，慢慢追真实值\n\nfunc _ready() -> void:\n    bar.max_value = 100.0\n    bar.value = 100.0\n\nfunc set_hp(current: int, maximum: int) -> void:\n    bar.max_value = float(maximum)\n    _real_value = float(current)  # 只改真实值\n\nfunc _process(delta: float) -> void:\n    _shown_value = lerp(_shown_value, _real_value, 10.0 * delta)  # 平滑追\n    bar.value = _shown_value  # 显示值给血条\n```\n\n## 逐行拆解\n- 两个值 —— 真实值立刻变，显示值慢慢追，中间那段就是掉血动画。\n- lerp 比例乘 delta —— 帧率变了速度不变。\n- max_value 跟着变 —— 血上限提升时血条也变长，百分比才对。\n- 别在 set_hp 里直接改 bar.value —— 那样就瞬移，没有反馈感。\n\n## 三个动手实验\n- 把 10.0 改成 1.0 和 50.0，比较过渡速度。\n- 删掉显示值直接用真实值，看掉血是不是一跳一跳。\n- 给血条加颜色变化：低于 30% 变红。\n\n## 一句话记住\n血条两个值：真实值立刻改，显示值慢慢追，中间那段就是手感。\n\n## 常见错误\n- 只改显示值不改真实值，下一次战斗数值对不上。\n- 每帧新建 ProgressBar，节点越堆越多。\n- 血上限变化时忘了改 max_value，血条永远不满。\n\n## 它在完整功能里的位置\n功能2 的受伤、功能10 的装备加血上限、功能6 的 Boss 血条，都靠这一课。\n"
 },
 {
  "id": "A14",
  "title": "只做屏幕震动",
  "series": "A 单点课",
  "stage": "2D",
  "category": "镜头与画面",
  "lesson_no": 14,
  "tags": [
   "震屏",
   "随机偏移",
   "衰减",
   "打击感"
  ],
  "summary": "只做一件事：受击时屏幕抖一下，越抖越小",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n按空格触发一次屏幕震动，画面抖 0.3 秒后停下。代码点：震屏就是给镜头加随机偏移，强度随时间衰减到 0。\n\n## 要建什么\n沿用 A11 的 camera_demo.tscn，脚本换成震屏版，或者新建一个 Camera2D 挂上。\n\n## 完整代码\n```gdscript\nextends Camera2D\n\n@export var shake_decay: float = 6.0  # 越大停得越快\n\nvar _shake: float = 0.0  # 当前震幅\n\nfunc shake(amount: float = 12.0) -> void:\n    _shake = maxf(_shake, amount)  # 取更大的那个，别叠加过头\n\nfunc _process(delta: float) -> void:\n    if Input.is_action_just_pressed(\"ui_accept\"):\n        shake()\n    if _shake > 0.05:\n        offset = Vector2(randf_range(-_shake, _shake), randf_range(-_shake, _shake))  # 随机偏移\n        _shake = lerp(_shake, 0.0, shake_decay * delta)  # 衰减\n    else:\n        _shake = 0.0\n        offset = Vector2.ZERO  # 停稳，必须归零\n```\n\n## 逐行拆解\n- offset —— Camera2D 的偏移，不影响节点位置，只影响画面。\n- randf_range —— 每帧随机一个方向，看起来才像震。\n- maxf —— 连续受击时取大值，避免震幅越叠越大。\n- 归零 —— 不收尾会留下永久偏移，画面一直歪。\n\n## 三个动手实验\n- 把 shake_decay 改成 1 和 30，看抖动时长。\n- 把 offset 换成 position，看是不是整个游戏世界都歪了。\n- 给不同事件不同震幅：普通受击 6、Boss 重击 20。\n\n## 一句话记住\n震屏 = 每帧随机偏移 + 强度衰减 + 结束归零。\n\n## 常见错误\n- 用 position 做震动，游戏逻辑跟着一起偏。\n- 结束不归零，画面永远歪一点。\n- 每帧叠加震幅，越打越晃。\n\n## 它在完整功能里的位置\n功能2 的受击、功能7 的范围技能、功能6 的 Boss 落地，都靠这一课加打击感。\n"
 },
 {
  "id": "A15",
  "title": "只做倒计时",
  "series": "A 单点课",
  "stage": "2D",
  "category": "界面显示",
  "lesson_no": 15,
  "tags": [
   "倒计时",
   "计时",
   "Label",
   "结束回调"
  ],
  "summary": "只做一件事：从 60 秒倒数到 0，时间到了触发一次事件",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n屏幕显示 60 秒倒计时，走到 0 就打印「时间到」并停住。代码点：倒计时是「剩余时间减 delta」，归零触发一次。\n\n## 要建什么\n场景 countdown.tscn：CanvasLayer → Label 改名 TimeLabel。脚本挂 CanvasLayer。\n\n## 完整代码\n```gdscript\nextends CanvasLayer\n\nsignal time_up  # 时间到，发一次\n\n@onready var label: Label = $TimeLabel\n\n@export var total_time: float = 60.0\nvar _left: float = 60.0\n\nfunc _ready() -> void:\n    _left = total_time\n\nfunc _process(delta: float) -> void:\n    if _left <= 0.0:\n        return  # 已经结束了，不再跑\n    _left = maxf(0.0, _left - delta)  # 减时间\n    var secs := int(ceil(_left))  # 向上取整，显示 1 的时候还有一点\n    label.text = \"%02d:%02d\" % [secs / 60, secs % 60]  # 分:秒\n    if _left <= 0.0:\n        label.text = \"00:00\"\n        time_up.emit()  # 只在归零那一帧发一次\n```\n\n## 三个动手实验\n- 把 total_time 改成 5，看倒计时和触发。\n- 把 ceil 换成 floor，看最后那一秒的显示差别。\n- 把 time_up.emit 移到 _process 外面，看会不会重复触发。\n\n## 一句话记住\n倒计时三件事：剩余时间减 delta、取整显示、归零只触发一次。\n\n## 常见错误\n- 用 delta 反着加，时间越走越多。\n- 归零后还在继续减，显示负数。\n- 每帧都发 time_up，事件触发十几次。\n\n## 它在完整功能里的位置\n功能5 的限时任务、功能6 的 Boss 阶段、功能4 的自动存档间隔，都是这个结构。\n"
 },
 {
  "id": "M01",
  "title": "切换场景",
  "series": "功能1 菜单与设置",
  "stage": "2D",
  "category": "菜单与流程",
  "lesson_no": 1,
  "tags": [
   "切换场景",
   "change_scene_to_file",
   "Button",
   "主菜单"
  ],
  "summary": "点一个按钮就从主菜单跳到游戏场景，只学这一件事",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n一个按钮，点它就换到另一个场景。代码点：get_tree().change_scene_to_file() 这一句到底做了什么。\n\n## 要建什么\n场景 menu_demo.tscn，根节点 Control，下面一个 Button 改名 BtnStart。\n脚本挂在这个 Button 上。\n\n## 完整代码\n```gdscript\nextends Button  # 脚本直接挂在按钮节点上\n\n@export var target_scene: String = \"res://scenes/game_world.tscn\"  # 要跳到哪，导出后能改\n\nfunc _ready() -> void:\n    pressed.connect(_on_pressed)  # 按钮被点，就执行下面的函数\n\nfunc _on_pressed() -> void:\n    get_tree().change_scene_to_file(target_scene)  # 一句就换场景\n```\n\n## 逐行拆解\n- extends Button —— 脚本挂什么节点，第一行就写它，这样才有 pressed 这个信号。\n- @export var target_scene —— 把路径做成可调参数，换关卡不用改代码。\n- pressed.connect(...) —— pressed 是按钮自带的信号，点一下发一次。\n- change_scene_to_file —— 先把旧场景整个释放掉，再加载新场景，所以旧场景的变量不会留到新场景。\n\n## 三个动手实验\n- 把 target_scene 改成不存在路径，点一下，看输出面板报什么错。\n- 在 _on_pressed 里加一句 print(\"点了\")，确认函数真的进来了。\n- 给按钮设 disabled = true，再点，看有没有反应，明白「没反应」和「报错」是两回事。\n\n## 一句话记住\n换场景就是一句话：change_scene_to_file(路径)，路径必须是 res:// 开头。\n\n## 常见错误\n- 路径写成绝对路径或漏了 res:// 前缀。\n- 按钮被别的 Control 盖住，点不到。\n- 旧场景是暂停状态切过去，新场景一进来就是冻住的。\n\n## 它在完整功能里的位置\n功能1 里，主菜单的开始按钮、继续按钮、退出确认按钮，都用这一课的一句话。\n"
 },
 {
  "id": "M02",
  "title": "按钮发信号",
  "series": "功能1 菜单与设置",
  "stage": "2D",
  "category": "菜单与流程",
  "lesson_no": 2,
  "tags": [
   "信号",
   "connect",
   "Button",
   "pressed",
   "回调"
  ],
  "summary": "按钮按下发信号、脚本用 connect 接住，搞懂信号和回调的关系",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n点按钮，界面上的字变成「开始游戏」。代码点：信号是广播，connect 是订阅，接到之后调哪个函数由你决定。\n\n## 要建什么\n场景 signal_demo.tscn，根节点 Control，下面一个 VBoxContainer，里面放 BtnStart（Button）和 Tip（Label）。\n脚本挂在根节点 Control 上。\n\n## 完整代码\n```gdscript\nextends Control\n\n@onready var btn_start: Button = $VBox/BtnStart  # 按路径拿到按钮\n@onready var tip: Label = $VBox/Tip  # 按路径拿到标签\n\nfunc _ready() -> void:\n    btn_start.pressed.connect(_on_start_pressed)  # 订阅「被按下」这件事\n\nfunc _on_start_pressed() -> void:\n    tip.text = \"开始游戏\"  # 收到通知后干自己的活\n    print(\"按钮说自己被点了，我这边收到了\")\n```\n\n## 逐行拆解\n- @onready —— 等节点真的进场景树了再取，写在 _ready 之前用会拿到 null。\n- pressed.connect(函数名) —— 注意是函数名，不带括号；带括号就变成「现在调用」了。\n- 回调函数里没有参数 —— 因为 pressed 信号本来就不带参数，参数个数必须对得上。\n- 信号的好处 —— 按钮不知道谁会关心它，它只负责喊一嗓子，界面自己决定接不接。\n\n## 三个动手实验\n- 把 _on_start_pressed 改名但 connect 没跟着改，运行看报什么错。\n- 在 _ready 里再连一次同一个函数，点一下看会不会执行两次。\n- 给按钮换一个信号（比如 button_down），体会同一节点能发好几种事件。\n\n## 一句话记住\n信号是「事情发生了」，connect 是「我要听」，回调是「听到了做什么」。\n\n## 常见错误\n- connect 里写了括号，变成立即调用。\n- 回调参数和信号对不上，连不上。\n- 节点路径写错，_ready 里先报错，后面的代码全不执行。\n\n## 它在完整功能里的位置\n功能1 的每个菜单按钮、功能6 的受击、功能8 的买卖，全靠这一课的信号连接。\n"
 },
 {
  "id": "M03",
  "title": "音量滑条",
  "series": "功能1 菜单与设置",
  "stage": "2D",
  "category": "菜单与流程",
  "lesson_no": 3,
  "tags": [
   "音量",
   "HSlider",
   "AudioServer",
   "分贝",
   "线性"
  ],
  "summary": "拖动滑条改主音量，搞懂线性值和分贝的换算",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n拖一根滑条，主音量跟着变。代码点：滑条给的是 0 到 1 的线性值，音频系统要的是分贝，两者要换算。\n\n## 要建什么\n场景 volume_demo.tscn，根节点 Control，下面一个 HSlider 改名 VolumeSlider（min_value 0、max_value 1、step 0.01，value 先给 0.8）。\n脚本挂在滑条上。\n\n## 完整代码\n```gdscript\nextends HSlider\n\nfunc _ready() -> void:\n    value_changed.connect(_on_value_changed)  # 拖动就触发\n    value = db_to_linear(AudioServer.get_bus_volume_db(0))  # 把当前音量读进滑条\n\nfunc _on_value_changed(v: float) -> void:\n    AudioServer.set_bus_volume_db(0, linear_to_db(maxf(v, 0.0001)))  # 换成 0 会变成负无穷\n```\n\n## 逐行拆解\n- 0 号总线 —— Master，就是总音量。\n- 线性值 —— 滑条的 0 到 1，0 是没声，1 是原始音量。\n- 分贝 —— 音频系统用 db 表示，0db 是原始音量，负数是变小。\n- linear_to_db / db_to_linear —— 两个方向各一句，别自己算。\n- maxf(v, 0.0001) —— 防止拖到 0 时算出来是负无穷，滑条再也拖不回来。\n\n## 三个动手实验\n- 把 maxf 去掉，拖到最左边，再往右拖，看音量回不回得来。\n- 把 0 号总线改成 1 号（前提是你建过一条总线），听有没有变化。\n- 在 _on_value_changed 里加 print(linear_to_db(v))，看着数值怎么变的。\n\n## 一句话记住\n界面用 0 到 1，音频用分贝，中间就两句换算函数。\n\n## 常见错误\n- 直接把 0 到 1 塞给 set_bus_volume_db，音量几乎听不出变化。\n- 拖到 0 没做保护，音量锁死在负无穷。\n- 忘了把当前音量读回滑条，一进设置页滑条停在默认位置。\n\n## 它在完整功能里的位置\n功能1 的设置面板里，音量、音效、音乐三条滑条都是这一课的复制品。\n"
 },
 {
  "id": "M04",
  "title": "设置存盘",
  "series": "功能1 菜单与设置",
  "stage": "2D",
  "category": "菜单与流程",
  "lesson_no": 4,
  "tags": [
   "ConfigFile",
   "user目录",
   "保存",
   "读取",
   "默认值"
  ],
  "summary": "用 ConfigFile 把音量存到本地文件，下次启动自动读回来",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n拖完音量，关掉游戏再开，音量还是上次那个数。代码点：ConfigFile 怎么存一组「分组—键—值」，读的时候怎么给默认值。\n\n## 要建什么\n不用建场景，新建脚本 settings_store.gd，挂在任意 Node 上，或者先放 autoload 里试。\n\n## 完整代码\n```gdscript\nextends Node\n\nconst PATH := \"user://settings.cfg\"  # user:// 是可写目录，导出后也有\n\nfunc save_settings(volume: float) -> void:\n    var cfg := ConfigFile.new()  # 一份配置\n    cfg.set_value(\"audio\", \"volume\", volume)  # 分组 / 键 / 值\n    var err := cfg.save(PATH)  # 真正写盘\n    if err != OK:\n        push_warning(\"存档失败：\" + str(err))\n\nfunc load_settings() -> float:\n    var cfg := ConfigFile.new()\n    if cfg.load(PATH) != OK:  # 文件不存在、格式坏了都会返回错误\n        return 0.8  # 第一次玩，给个默认值\n    return float(cfg.get_value(\"audio\", \"volume\", 0.8))  # 第三个参数是兜底默认值\n```\n\n## 逐行拆解\n- user:// —— 每台机器各自的用户目录，不会被导出打包带走，正好放设置。\n- set_value(分组, 键, 值) —— 三层结构，读的时候也要三层对上。\n- save 返回错误码 —— 路径没权限、磁盘满都会返回非 OK，别当它一定成功。\n- get_value 的第三参数 —— 键不存在时用这个值，比先 has_key 再取省事。\n\n## 三个动手实验\n- 存一次、读一次，把读到的值 print 出来。\n- 把 PATH 改成一个不存在的目录（比如 user://a/b/settings.cfg），看 save 返回什么。\n- 手动把 settings.cfg 里的 volume 改成 0.2，进游戏看滑条停在哪儿。\n\n## 一句话记住\n配置就三层：分组、键、值；存要判错误码，读要给默认值。\n\n## 常见错误\n- 用 res:// 存设置，导出后只读，写不进去。\n- 读的时候分组名或键名打错，永远读到默认值。\n- 忘了改成 float，读出来是字符串却当数字用。\n\n## 它在完整功能里的位置\n功能1 的设置面板靠它记住音量画质，功能4 的存档用的是同一套思路，只是内容更多。\n"
 },
 {
  "id": "M05",
  "title": "暂停开关",
  "series": "功能1 菜单与设置",
  "stage": "2D",
  "category": "菜单与流程",
  "lesson_no": 5,
  "tags": [
   "暂停",
   "get_tree().paused",
   "process_mode",
   "Esc"
  ],
  "summary": "按 Esc 冻住整个游戏并弹出暂停菜单，再按一次继续",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n按 Esc 全场停下、暂停菜单出来；再按一次恢复。代码点：paused 冻的是谁，process_mode 为什么必须改。\n\n## 要建什么\n场景 pause_demo.tscn，根节点 CanvasLayer 改名 PauseMenu，下面一个 PanelContainer 里面放个 Label 写「已暂停」。\n脚本挂在 PauseMenu 上；场景里再随便放个会动的节点，用来观察停没停。\n\n## 完整代码\n```gdscript\nextends CanvasLayer\n\nfunc _ready() -> void:\n    visible = false  # 开局不显示\n    process_mode = Node.PROCESS_MODE_ALWAYS  # 暂停时这一层还要活着\n\nfunc _unhandled_input(event: InputEvent) -> void:\n    if event.is_action_pressed(\"ui_cancel\"):  # Esc 是内置动作\n        get_tree().paused = not get_tree().paused  # 一行开关\n        visible = get_tree().paused  # 冻结了就把菜单亮出来\n        get_viewport().set_input_as_handled()  # 这个键我吃掉了，别再传下去\n```\n\n## 逐行拆解\n- get_tree().paused —— 一开真，所有节点的 _process 和 _physics_process 都停。\n- PROCESS_MODE_ALWAYS —— 本节点不受 paused 影响，否则暂停菜单自己也停了，按 Esc 再也恢复不了。\n- _unhandled_input —— 界面没处理的输入才到这儿，适合做全局快捷键。\n- set_input_as_handled —— 防止同一次按键被别的脚本再处理一遍。\n\n## 三个动手实验\n- 把 process_mode 那行删掉，暂停后再按 Esc，看还能不能恢复。\n- 把 paused 改成 true 写死，观察场景里的动画是不是一进来就停。\n- 把 ui_cancel 换成自定义动作 pause_game，去输入映射里绑 P 键。\n\n## 一句话记住\npaused 一开全场冻住，只有设了 ALWAYS 的节点还能动。\n\n## 常见错误\n- 暂停菜单自己也被冻住，按什么都没反应。\n- 暂停时还在跑计时器，恢复后时间一下跳过去。\n- 用 _input 又没标记已处理，一次按键触发两遍开关。\n\n## 它在完整功能里的位置\n功能1 的暂停菜单、功能8 的商店面板、功能10 的装备面板，用的都是这一课。\n"
 },
 {
  "id": "ZM1",
  "title": "菜单组装",
  "series": "功能1 菜单与设置",
  "stage": "2D",
  "category": "菜单与流程",
  "lesson_no": 6,
  "tags": [
   "组装",
   "autoload",
   "菜单管家",
   "场景切换",
   "暂停"
  ],
  "summary": "把 M01–M05 拼成一套菜单管家：切场景、开关暂停、存读设置都由一个人管",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n把前面五课的零件拼成一个菜单管家：主菜单能开始游戏、能进设置、能退出，游戏里能暂停。代码点：为什么这些事要收在一个 autoload 里，而不是散在各个界面。\n\n## 要建什么\n脚本 game_manager.gd，项目设置 → Autoload 里注册成 GameManager。三个场景：main_menu、settings_panel、game_world，各有一个返回按钮。\n\n## 完整代码\n```gdscript\nextends Node  # 菜单管家，注册成 autoload\n\nconst MAIN_MENU := \"res://scenes/main_menu.tscn\"\nconst GAME_WORLD := \"res://scenes/game_world.tscn\"\n\nfunc goto_scene(path: String) -> void:\n    get_tree().paused = false  # 换场景前先解冻，不然新场景一进来就是停的\n    get_tree().change_scene_to_file(path)\n\nfunc start_game() -> void:\n    goto_scene(GAME_WORLD)\n\nfunc back_to_menu() -> void:\n    goto_scene(MAIN_MENU)\n\nfunc set_paused(on: bool) -> void:\n    get_tree().paused = on  # 全场唯一开关\n\nfunc quit_game() -> void:\n    get_tree().quit()  # 真退出，不是换场景\n```\n\n## 逐行拆解\n- autoload —— 全局只有一份，任何界面都能直接写 GameManager.xxx，不用互相找节点。\n- 换场景前解冻 —— 忘了这一句，从暂停状态回主菜单，主菜单按钮全点不动。\n- 一个 set_paused —— 暂停只有这一个入口，界面只负责喊「要暂停」，别各自改 paused。\n- quit_game —— 桌面端能退，手机端会被系统接管，不影响。\n\n## 三个动手实验\n- 在暂停状态下点「返回主菜单」，故意删掉解冻那行，看主菜单是不是点不动。\n- 把 start_game 里的路径改成 bad.tscn，看报错怎么提示。\n- 给 GameManager 加一个 print，在每个函数里打一行，把操作顺序看清楚。\n\n## 一句话记住\n需要全局唯一的开关和跳转，就放进 autoload；界面只管喊，管家只管做。\n\n## 常见错误\n- 每个界面自己改 paused，状态互相打架。\n- 换场景没解冻，新场景像卡死。\n- 把界面节点塞进 autoload，切场景时跟着一起被清掉。\n\n## 它在完整功能里的位置\n这是原功能1 的骨架：M01 负责跳、M02 负责按钮、M03 音量、M04 存盘、M05 暂停，全由这个管家调用。\n"
 },
 {
  "id": "A01",
  "title": "读输入",
  "series": "功能2 角色控制",
  "stage": "2D",
  "category": "角色动作",
  "lesson_no": 1,
  "tags": [
   "输入",
   "Input.get_axis",
   "输入映射",
   "方向值"
  ],
  "summary": "只做一件事：读出方向值 -1、0、1，并用 print 确认自己读对了",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n不让人物动，只让它在按下左右键时把方向值打印出来。代码点：Input.get_axis 为什么返回 -1、0、1 这三种数。\n\n## 要建什么\n场景 input_demo.tscn，根节点 Node2D 就行，下面放个 Label 显示提示。\n脚本挂根节点。项目设置 → 输入映射里确认已经有 move_left（A / 左方向键）和 move_right（D / 右方向键）。\n\n## 完整代码\n```gdscript\nextends Node2D\n\nfunc _physics_process(_delta: float) -> void:\n    var dir := Input.get_axis(\"move_left\", \"move_right\")  # 左动作减右动作\n    if dir != 0.0:\n        print(\"方向值：\", dir)  # 只按左是 -1，只按右是 1，都不按是 0\n```\n\n## 逐行拆解\n- get_axis(负动作, 正动作) —— 内部就是把两个动作的强度相减，所以按左是 0-1=-1。\n- 用 _physics_process —— 输入读取跟物理同步，后面接 move_and_slide 不会有抖动。\n- dir != 0 —— 没按键时不打印，否则每帧刷一行，看不清。\n- 输入映射 —— 键位写在项目设置里，代码只认动作名，换键盘换手柄不用改一行代码。\n\n## 三个动手实验\n- 同时按住左右，看输出是几（两个动作相减成 0）。\n- 把 move_left 换成自定义动作，绑定到手柄摇杆，看数值还对不对。\n- 在输入映射里给动作加个手柄键，摇杆推一半，看数值是不是 0.5 这种中间值。\n\n## 一句话记住\n输入只有一个出口：get_axis 给你 -1 到 1，其他什么都别自己判。\n\n## 常见错误\n- 直接读 Input.is_key_pressed，换手柄就失效。\n- 动作名打错，永远读到 0，人物一动不动。\n- 在 _process 里读输入又用物理移动，偶尔会漏帧。\n\n## 它在完整功能里的位置\n功能2 的移动、冲刺、攻击方向，第一步全是这一课的方向值。\n"
 },
 {
  "id": "A02",
  "title": "方向向量",
  "series": "功能2 角色控制",
  "stage": "2D",
  "category": "角色动作",
  "lesson_no": 2,
  "tags": [
   "向量",
   "归一化",
   "长度",
   "方向"
  ],
  "summary": "把 -1 到 1 的方向值变成单位向量，斜着走不会变快",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n算出「我要往哪走」的单位向量，并打印它的长度。代码点：为什么斜着走必须归一化。\n\n## 要建什么\n沿用 input_demo.tscn，把脚本改成算向量，不需要新场景。\n\n## 完整代码\n```gdscript\nextends Node2D\n\nfunc _physics_process(_delta: float) -> void:\n    var dir := Vector2(\n        Input.get_axis(\"move_left\", \"move_right\"),\n        Input.get_axis(\"move_up\", \"move_down\")\n    )  # x 是左右，y 是上下\n    if dir.length() > 1.0:\n        dir = dir.normalized()  # 斜着按两个键，长度会到 1.41，压回 1\n    print(\"方向：\", dir, \"  长度：\", dir.length())\n```\n\n## 逐行拆解\n- Vector2(x, y) —— 用两个方向值拼一个向量，表示「往哪个方向」。\n- length() —— 勾股定理，斜着按两个键长度是 1.41，比直着走快 41%。\n- normalized() —— 长度压成 1，方向不变，速度就只由 move_speed 决定。\n- 判 length() > 1 —— 直着走时长度已经是 1，不用再算一次。\n\n## 三个动手实验\n- 删掉归一化那两行，斜着走一段，肉眼对比速度差。\n- 把长度打印出来，分别只按右、按右上，看 1 和 1.41。\n- 只对 x 归一化（dir.x = signf(dir.x)），试出「八方向」手感。\n\n## 一句话记住\n方向向量算完先归一化，速度才不会因为斜着走作弊。\n\n## 常见错误\n- 两个轴各乘一次速度，斜向速度翻倍。\n- 归一化写在乘速度之后，白做。\n- 摇杆是模拟量，硬判断 if dir.x > 0，把中间值丢了。\n\n## 它在完整功能里的位置\n功能2 的移动、冲刺方向、攻击朝向，都是这一课那颗单位向量。\n"
 },
 {
  "id": "A03",
  "title": "位移与 delta",
  "series": "功能2 角色控制",
  "stage": "2D",
  "category": "角色动作",
  "lesson_no": 3,
  "tags": [
   "delta",
   "位移",
   "position",
   "move_and_slide",
   "帧率"
  ],
  "summary": "让方块按方向真的走起来，搞懂为什么乘 delta、move_and_slide 又为什么不乘",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n方块能左右走了。代码点：手写位移要乘 delta，交给 move_and_slide 就不用乘。\n\n## 要建什么\n场景 walk_demo.tscn，根节点 CharacterBody2D 改名 Player，下面加 Sprite2D（或 ColorRect）和 CollisionShape2D。\n脚本挂在 Player 上。\n\n## 完整代码\n```gdscript\nextends CharacterBody2D\n\n@export var move_speed: float = 220.0  # 每秒走多少像素\n\nfunc _physics_process(delta: float) -> void:\n    var dir := Input.get_axis(\"move_left\", \"move_right\")  # -1 / 0 / 1\n    velocity.x = dir * move_speed  # 单位是像素每秒，不是每帧\n    move_and_slide()  # 这个函数自己会乘 delta，并处理碰撞\n```\n\n## 逐行拆解\n- velocity 的单位是「每秒」 —— 所以写 220 就是每秒 220 像素，跟帧率无关。\n- move_and_slide() 内部乘 delta —— 你给它每秒速度，它负责换算成这一帧走多远。\n- 如果手写 position += —— 那就必须自己乘 delta，否则 144 帧的机器跑得比 60 帧快一倍多。\n- 为什么用 _physics_process —— 物理按固定步长跑，移动更稳，不会因为掉帧穿墙。\n\n## 三个动手实验\n- 把 move_speed 改成 20 和 800，感受数值和速度的关系。\n- 新建一个普通 Node2D，用 position += dir * speed * delta 写一遍，对比两种写法。\n- 故意删掉 delta（手写那版），把窗口拖大拖小，看速度有没有变。\n\n## 一句话记住\n速度按秒写，交给 move_and_slide；自己动手加位置，就得乘 delta。\n\n## 常见错误\n- 给 velocity 乘了 delta，结果移动慢得离谱。\n- 用 _process 做移动，掉帧时角色一顿一顿。\n- 忘了 move_and_slide，速度算得对但画面上不动。\n\n## 它在完整功能里的位置\n功能2 的整套移动都建立在这一课：速度按秒、位移交给物理函数。\n"
 },
 {
  "id": "A04",
  "title": "重力与落地",
  "series": "功能2 角色控制",
  "stage": "2D",
  "category": "角色动作",
  "lesson_no": 4,
  "tags": [
   "重力",
   "gravity",
   "velocity.y",
   "is_on_floor",
   "落地"
  ],
  "summary": "方块自己往下掉，踩到地板站住；搞清楚速度累加和落地清零",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n一个方块从空中掉下来，踩到地板停住。代码点：重力是「每帧给速度加一点」，落地要把竖直速度清掉。\n\n## 要建什么\n场景 gravity_demo.tscn：根节点 CharacterBody2D 叫 Player（挂 Sprite2D、CollisionShape2D），再放一个 StaticBody2D 当 Floor（下面挂 CollisionShape2D，拉宽）。\n脚本挂 Player。\n\n## 完整代码\n```gdscript\nextends CharacterBody2D\n\n@export var gravity: float = 980.0  # 每秒往下加多少速度\n\nfunc _physics_process(delta: float) -> void:\n    if not is_on_floor():\n        velocity.y += gravity * delta  # 速度越加越快，所以是加速下落\n    else:\n        velocity.y = 0.0  # 落地清零，不然会一直往下攒\n    move_and_slide()  # 移动并检测碰撞，is_on_floor 靠它更新\n```\n\n## 逐行拆解\n- velocity.y += gravity * delta —— 重力不是位移，是「加速度」，所以要累加到速度上。\n- is_on_floor() —— move_and_slide 每帧检测脚下有没有碰撞体，结果存在这里。\n- 落地清零 —— 不清零的话，站在地上时速度还在涨，一起跳就窜出去。\n- 顺序 —— 先算速度，再 move_and_slide，脚下信息才是这一帧的。\n\n## 三个动手实验\n- 把 gravity 改成 100，看飘；改成 4000，看砸下来。\n- 删掉落地清零那行，站几秒再跳，观察跳得多高。\n- 把 Floor 换成 Area2D，看 is_on_floor 还能不能为真。\n\n## 一句话记住\n重力往速度上加，落地把竖直速度清掉，顺序永远是先算后移。\n\n## 常见错误\n- 把 gravity 当成位移直接加给 position。\n- 忘了 is_on_floor 判断，速度越攒越大。\n- 地板没碰撞体，人物一路掉出屏幕。\n\n## 它在完整功能里的位置\nA04 是跳跃的地基：先有稳定的下落和落地，A05 才谈得上起跳。\n"
 },
 {
  "id": "A05",
  "title": "只做跳跃",
  "series": "功能2 角色控制",
  "stage": "2D",
  "category": "角色动作",
  "lesson_no": 5,
  "tags": [
   "跳跃",
   "velocity",
   "gravity",
   "is_on_floor",
   "CharacterBody2D",
   "delta"
  ],
  "summary": "一个方块站在地板上，按空格跳起来再落回去；只讲跳跃，不讲移动和攻击",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n一个方块站在地板上，按空格跳起来，再落回去。这一课不写左右移动、不写攻击、不写动画。\n这一课只弄懂一件事：为什么给一个负速度就是往上跳，为什么每帧都要加重力，为什么只在落地时允许起跳。\n\n## 要建什么\n新建场景 jump_demo.tscn，根节点用 CharacterBody2D 改名 Player，下面加 CollisionShape2D（画个矩形）和 Sprite2D（给张图，没有就放 ColorRect）。\n再加一个 StaticBody2D 当地板，下面挂 CollisionShape2D 拉宽。\n脚本挂在 Player 上。\n\n## 完整代码\n```gdscript\nextends CharacterBody2D\n\n@export var jump_force: float = -420.0  # 负数=向上，Godot 的 y 轴向下为正\n@export var gravity: float = 980.0  # 每秒往下增加多少速度\n\nfunc _physics_process(delta: float) -> void:\n    velocity.y += gravity * delta  # 每帧都往下拽一点，不按键也会落\n    if is_on_floor() and Input.is_action_just_pressed(\"ui_accept\"):  # 站地上才允许起跳\n        velocity.y = jump_force  # 直接把竖直速度覆盖成向上的\n    move_and_slide()  # 把算好的速度真正移动出去，并处理碰撞\n```\n\n## 逐行拆解\n- jump_force = -420.0 —— 屏幕坐标 y 向下增大，所以向上是负数。写成正数会变成往下扎，直接穿地板。\n- velocity.y += gravity * delta —— 速度每帧累加，越掉越快，这就是重力。删掉这行，跳起来就一直往上飘，落不回来。\n- is_on_floor() —— 只有站在地面上才为真，防止空中连跳。删掉这个条件，按住空格能在空中一路往上飞。\n- is_action_just_pressed —— 只在按下的那一帧为真。改成 is_action_pressed，按住就每帧起跳。\n- velocity.y = jump_force —— 覆盖，不是累加。写成 += jump_force，连按会叠加，越跳越高。\n- move_and_slide() —— CharacterBody2D 专用的移动函数，会处理碰撞和贴墙。删掉它，速度算得再对，方块也不会动。\n\n## 三个动手实验\n- 把 gravity 改成 100，看跳起来像在月球；改成 3000，看跳得像被钉在地上。\n- 把 is_action_just_pressed 换成 is_action_pressed，按住空格试试——这就是「连跳 Bug」的由来。\n- 把 velocity.y = jump_force 改成 velocity.y += jump_force，连续按空格，看它越飞越高。\n\n## 一句话记住\n跳跃就是三件事：一帧给一个向上的速度、每帧都往下拽、落地才允许再跳。\n\n## 常见错误\n- 把向上写成正数，方块往地板里钻。\n- 用 _process 而不是 _physics_process 做物理，手感随帧率飘。\n- 忘了 move_and_slide()，只有数值在变，画面不动。\n\n## 它在完整功能里的位置\nA05 是功能2 角色控制的第一块骨头，后面 A06 加二段跳、A07 状态机把它包成 jump 状态、A08 冲刺和它并列。\n"
 },
 {
  "id": "A06",
  "title": "二段跳",
  "series": "功能2 角色控制",
  "stage": "2D",
  "category": "角色动作",
  "lesson_no": 6,
  "tags": [
   "二段跳",
   "跳跃次数",
   "jumps_left",
   "落地重置"
  ],
  "summary": "空中还能再跳一次，落地次数回满；搞懂「次数」比「是否在空中」好用的地方",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n在地面起跳后，空中再按一次还能跳第二下，落地后次数回满。代码点：用剩余次数记账，比用布尔量判断「在不在空中」灵活得多。\n\n## 要建什么\n沿用 jump_demo.tscn（A05 那个），脚本换成本课的。\n\n## 完整代码\n```gdscript\nextends CharacterBody2D\n\n@export var jump_force: float = -420.0  # 负数=向上\n@export var gravity: float = 980.0\n@export var max_jumps: int = 2  # 最多跳几次，想要三段跳就改 3\n\nvar jumps_left: int = 2  # 还剩几次，开局给满\n\nfunc _physics_process(delta: float) -> void:\n    velocity.y += gravity * delta  # 一直往下拽\n    if is_on_floor():\n        jumps_left = max_jumps  # 落地就回满，二段跳的关键一句\n    if Input.is_action_just_pressed(\"ui_accept\") and jumps_left > 0:\n        velocity.y = jump_force  # 覆盖成向上\n        jumps_left -= 1  # 用掉一次\n    move_and_slide()\n```\n\n## 逐行拆解\n- jumps_left —— 一个整数就是一本「还能跳几次」的账，比记 is_jumping 更好扩展。\n- 落地回满 —— 写在重力之后、判断之前，保证这一帧落地就能跳。\n- 覆盖 velocity.y —— 用 = 不用 +=，否则第二段跳会叠在第一段的速度上，越跳越高。\n- max_jumps —— 三段跳、滑翔跳都只是改这个数，逻辑不用动。\n\n## 三个动手实验\n- 把 max_jumps 改成 1，变成普通单段跳；改成 3，试试三段跳手感。\n- 把落地回满那句删掉，看跳两次以后还能不能跳。\n- 把 velocity.y = jump_force 改成 -=，连续按，看会不会飞天。\n\n## 一句话记住\n跳跃次数用整数记账，落地清零，按键减一，覆盖不累加。\n\n## 常见错误\n- 用 is_on_floor 直接判断能不能跳，到了空中就再也跳不了。\n- 减法写成加法，二段跳变成无限跳。\n- 落地回满放的位置不对，出现「落地了却不能跳」。\n\n## 它在完整功能里的位置\nA06 加在 A05 后面，功能2 的跳跃由一次变两次，组装课时它并进 jump 状态。\n"
 },
 {
  "id": "A07",
  "title": "状态机",
  "series": "功能2 角色控制",
  "stage": "2D",
  "category": "角色动作",
  "lesson_no": 7,
  "tags": [
   "状态机",
   "enum",
   "match",
   "状态切换"
  ],
  "summary": "用枚举加 match 管四个状态，先把切换打印出来，不接动画不接移动",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n只做状态切换本身：站着、跑、跳起、下落四个状态，按键时打印「从哪个状态切到哪个」。代码点：状态机本质就是一个变量加一组分支。\n\n## 要建什么\n沿用 walk_demo.tscn，脚本换成下面的，先不接任何画面。\n\n## 完整代码\n```gdscript\nextends CharacterBody2D\n\nenum State { IDLE, RUN, JUMP, FALL }  # 四个状态，名字自己起\nvar state: State = State.IDLE  # 当前状态，只有一个\n\n@export var jump_force: float = -420.0\n@export var gravity: float = 980.0\n\nfunc set_state(next: State) -> void:\n    if state == next:\n        return  # 同一个状态不重复进\n    print(State.keys()[state], \" -> \", State.keys()[next])  # 看清切换路径\n    state = next\n\nfunc _physics_process(delta: float) -> void:\n    velocity.y += gravity * delta\n    var dir := Input.get_axis(\"move_left\", \"move_right\")\n    velocity.x = dir * 220.0\n    if is_on_floor():\n        if Input.is_action_just_pressed(\"ui_accept\"):\n            velocity.y = jump_force\n            set_state(State.JUMP)\n        elif absf(dir) > 0.1:\n            set_state(State.RUN)\n        else:\n            set_state(State.IDLE)\n    elif velocity.y < 0.0:\n        set_state(State.JUMP)  # 还在往上\n    else:\n        set_state(State.FALL)  # 开始往下\n    move_and_slide()\n```\n\n## 逐行拆解\n- enum —— 给状态起名字，比记 0、1、2 好读，写错名字编译器直接报。\n- set_state 一个入口 —— 所有切换只走这里，以后想加音效、加动画，只改这一个函数。\n- 同一状态直接 return —— 否则每帧都在刷同一个状态，动画会不停重播。\n- 落地优先判断 —— 先看站没站在地上，再分跑、站、跳，分支不会互相打脸。\n\n## 三个动手实验\n- 在 set_state 里加一句 print(delta)，看每帧调用了几次。\n- 去掉「同一状态 return」，跳起来后看输出刷多少行。\n- 加一个 DASH 状态，先只在按键时切进去，不做任何移动。\n\n## 一句话记住\n状态机 = 一个状态变量 + 一个切换入口 + 一组分支，别无其他。\n\n## 常见错误\n- 状态散在多个 if 里各改各的，最后对不上。\n- 加了新状态忘了在分支里处理，人物卡住不动。\n- 用字符串当状态，拼错也不报错，调半天。\n\n## 它在完整功能里的位置\nA07 是功能2 的中枢，A08 冲刺、A09 攻击、A10 受击都各占一个状态。\n"
 },
 {
  "id": "A08",
  "title": "冲刺",
  "series": "功能2 角色控制",
  "stage": "2D",
  "category": "角色动作",
  "lesson_no": 8,
  "tags": [
   "冲刺",
   "计时",
   "方向锁",
   "无敌",
   "冷却"
  ],
  "summary": "按 Shift 向前冲一段，冲刺期间速度锁定、方向锁定，结束后恢复正常",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n按 Shift 冲刺一小段。代码点：用「剩余时间」做计时器，冲刺期间接管速度，结束后交还控制。\n\n## 要建什么\n沿用 walk_demo.tscn，脚本换成本课的。\n输入映射里加一个动作 dash，绑 Shift。\n\n## 完整代码\n```gdscript\nextends CharacterBody2D\n\n@export var move_speed: float = 220.0\n@export var dash_speed: float = 520.0\n@export var dash_time: float = 0.15  # 冲刺持续多久\n@export var dash_cooldown: float = 0.4  # 冷却\n\nvar _dash_left: float = 0.0  # 冲刺剩余时间\nvar _cd_left: float = 0.0  # 冷却剩余时间\nvar _facing: float = 1.0  # 朝向，1 右 -1 左\n\nfunc _physics_process(delta: float) -> void:\n    _cd_left = maxf(0.0, _cd_left - delta)  # 冷却自己往下走\n    var dir := Input.get_axis(\"move_left\", \"move_right\")\n    if absf(dir) > 0.1:\n        _facing = signf(dir)  # 记住最后朝哪边，冲刺就用这个方向\n    if Input.is_action_just_pressed(\"dash\") and _cd_left <= 0.0 and _dash_left <= 0.0:\n        _dash_left = dash_time\n        _cd_left = dash_time + dash_cooldown\n    if _dash_left > 0.0:\n        _dash_left -= delta  # 冲刺计时\n        velocity = Vector2(_facing * dash_speed, 0.0)  # 接管速度，锁方向\n    else:\n        velocity.x = dir * move_speed  # 平时交还给玩家\n    move_and_slide()\n```\n\n## 逐行拆解\n- 剩余时间做计时 —— 每帧减 delta，减到 0 就结束，不用 Timer 节点，也不用信号。\n- _facing —— 冲刺方向由「最后一次输入」决定，站着不动按冲刺也有方向。\n- 冷却从冲刺开始算 —— _cd_left 给 dash_time + cooldown，冲完还要等冷却。\n- 分支接管 —— 冲刺时整块 velocity 被覆盖，普通移动那行就不会执行。\n\n## 三个动手实验\n- 把 dash_time 改成 0.5，看是不是冲出很远。\n- 把 velocity = ... 改成 velocity.x = ...，冲刺时试着按上下，看能不能斜着冲。\n- 加一个冲刺无敌标记，在 A10 的 take_damage 里判它，冲过去不掉血。\n\n## 一句话记住\n冲刺就是：计时器加一、冷却减一、期间接管速度、结束交还。\n\n## 常见错误\n- 用 await 做冲刺计时，一暂停就乱。\n- 冷却和持续时间共用一个变量，冲完立刻又能冲。\n- 冲刺时仍然按输入改方向，冲出去变成拐弯。\n\n## 它在完整功能里的位置\nA08 在功能2 里是独立状态：按键切 DASH，计时结束切回 IDLE 或 FALL。\n"
 },
 {
  "id": "A09",
  "title": "攻击判定",
  "series": "功能2 角色控制",
  "stage": "2D",
  "category": "角色动作",
  "lesson_no": 9,
  "tags": [
   "攻击",
   "Area2D",
   "monitoring",
   "判定窗口",
   "一次结算"
  ],
  "summary": "挥剑那一瞬间开一个判定区，命中只扣一次血，判定窗口结束自动关闭",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n按攻击键，面前出现一个 0.12 秒的判定区，碰到敌人扣一次血。代码点：判定区要「开关」，不然会一直挂在场景里反复命中。\n\n## 要建什么\nScene 里给角色加一个 Area2D 改名 AttackArea（挂 CollisionShape2D，摆在前方），脚本挂 AttackArea。\n敌人放一个 Area2D 叫 Hurtbox，挂下面的敌人脚本。\n\n## 完整代码\n```gdscript\nextends Area2D\n\n@onready var shape: CollisionShape2D = $CollisionShape2D\n\nfunc _ready() -> void:\n    monitoring = false  # 开局关掉\n    shape.disabled = true\n    body_entered.connect(_on_body_entered)\n\nfunc swing() -> void:\n    monitoring = true  # 开判定\n    shape.disabled = false\n    await get_tree().create_timer(0.12, true).timeout  # 窗口时长，暂停时也走\n    monitoring = false  # 关判定\n    shape.disabled = true\n\nfunc _on_body_entered(body: Node2D) -> void:\n    if body.has_method(\"take_damage\"):\n        body.take_damage(8, global_position)  # 只结算一次，进来那下\n```\n\n## 逐行拆解\n- monitoring / disabled 都关 —— 两个都要，少一个会漏判或报错。\n- await 计时 —— 0.12 秒就够，人眼刚好感觉有判定。\n- body_entered —— 只在「刚进来」触发一次，所以天然一次结算。\n- 用 has_method 判断 —— 谁都能挨打，不一定非得是敌人。\n\n## 三个动手实验\n- 把窗口改成 0.5 秒，挥一下走过去，看是不是能连打几下。\n- 删掉 has_method 判断，拿攻击区碰墙壁，看报什么错。\n- 把 body_entered 换成 area_entered，两侧都用 Area2D 试一遍。\n\n## 一句话记住\n判定区平时关着，出手才开一小会儿，进来那一下结算一次。\n\n## 常见错误\n- 判定区一直开着，人站在敌人旁边一直掉血。\n- 用 _process 检测重叠，同一帧重复结算。\n- 攻击区放在角色根节点上，转身后判定还在反方向。\n\n## 它在完整功能里的位置\nA09 给功能2 补上「打得到人」，A10 再补「挨打」，两边合起来才是完整战斗。\n"
 },
 {
  "id": "A10",
  "title": "受击击退",
  "series": "功能2 角色控制",
  "stage": "2D",
  "category": "角色动作",
  "lesson_no": 10,
  "tags": [
   "受击",
   "take_damage",
   "击退",
   "无敌时间",
   "向量反向"
  ],
  "summary": "挨打掉血、被推离攻击者，0.4 秒内不再掉血，做出打击感",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n角色挨打：掉血、往反方向被推开、短暂无敌。代码点：击退方向是「自己减对方」的向量，无敌就用一段倒计时。\n\n## 要建什么\n沿用 walk_demo.tscn，脚本加进 Player，血量先只 print。\n\n## 完整代码\n```gdscript\nextends CharacterBody2D\n\n@export var health: int = 30\nvar _invincible: float = 0.0  # 无敌剩余时间\n\nfunc take_damage(amount: int, from: Vector2) -> void:\n    if _invincible > 0.0:\n        return  # 还在无敌，直接忽略\n    health = maxi(0, health - amount)\n    var push := (global_position - from).normalized()  # 从攻击者指向自己\n    velocity = push * 260.0  # 整块覆盖，击退更干脆\n    _invincible = 0.4\n    print(\"掉血 \", amount, \" 剩余 \", health)\n\nfunc _physics_process(delta: float) -> void:\n    _invincible = maxf(0.0, _invincible - delta)  # 无敌时间自己走\n    velocity.y += 980.0 * delta  # 重力照旧\n    move_and_slide()\n```\n\n## 逐行拆解\n- 先判无敌 —— 放在最前面，省得后面所有计算白算。\n- 自己减对方 —— 向量减法给方向，normalized 只留方向，再乘一个击退力度。\n- 覆盖 velocity —— 击退压过当前移动，玩家会短暂失去控制，这就是打击感来源。\n- 无敌倒计时 —— 一次受击 0.4 秒，够躲开连击，又不至于无敌太久。\n\n## 三个动手实验\n- 把 260 改成 800，看会不会飞出屏幕。\n- 把无敌删掉，站在敌人旁边，看血量掉多快。\n- 把 push 换成 from - global_position，看击退方向反了没有。\n\n## 一句话记住\n击退方向＝自己减对方，无敌就是一段倒计时，先判再扣血。\n\n## 常见错误\n- 击退写在扣血之前又没判无敌，一次攻击掉好几次血。\n- 用 += 加击退，跟现有速度叠在一起，方向乱飞。\n- 无敌用布尔量，没有时间概念，一挨打就永久无敌。\n\n## 它在完整功能里的位置\nA10 是功能2 战斗闭环的最后一块：A09 打出去，A10 挨回来，组装课时两边共用 take_damage。\n"
 },
 {
  "id": "ZA2",
  "title": "角色控制组装",
  "series": "功能2 角色控制",
  "stage": "2D",
  "category": "角色动作",
  "lesson_no": 11,
  "tags": [
   "组装",
   "PlayerController",
   "状态机",
   "冲刺",
   "攻击"
  ],
  "summary": "把 A01–A10 拼回一个 PlayerController：状态优先、冲刺接管、攻击开窗、受击打断",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n把前面的零件按顺序拼成一个真正的角色控制器，并讲清楚「为什么这么排」。代码点：状态优先级决定手感。\n\n## 要建什么\nPlayer（CharacterBody2D）挂 PlayerController.gd，下面加 Sprite2D、CollisionShape2D、AttackArea（A09 那个）、Hurtbox 可不加。\n\n## 完整代码\n```gdscript\nextends CharacterBody2D\n\nenum State { IDLE, RUN, JUMP, FALL, DASH, HURT }\nvar state: State = State.IDLE\n\n@export var move_speed: float = 220.0\n@export var jump_force: float = -420.0\n@export var gravity: float = 980.0\n@export var dash_speed: float = 520.0\n@export var dash_time: float = 0.15\n@export var health: int = 30\n\nvar jumps_left: int = 2\nvar _dash_left: float = 0.0\nvar _cd_left: float = 0.0\nvar _hurt_left: float = 0.0\nvar _facing: float = 1.0\n\n@onready var attack_area: Area2D = $AttackArea\n\nfunc _physics_process(delta: float) -> void:\n    _cd_left = maxf(0.0, _cd_left - delta)\n    if _hurt_left > 0.0:\n        _hurt_left -= delta  # 受击期间玩家没有控制权\n    else:\n        _handle_move(delta)  # 平时才响应输入\n    velocity.y += gravity * delta\n    move_and_slide()\n    _update_state()\n\nfunc _handle_move(delta: float) -> void:\n    var dir := Input.get_axis(\"move_left\", \"move_right\")\n    if absf(dir) > 0.1:\n        _facing = signf(dir)\n    if Input.is_action_just_pressed(\"dash\") and _cd_left <= 0.0 and _dash_left <= 0.0:\n        _dash_left = dash_time\n        _cd_left = dash_time + 0.4\n    if _dash_left > 0.0:\n        _dash_left -= delta\n        velocity = Vector2(_facing * dash_speed, 0.0)  # 冲刺优先于走路\n        return\n    velocity.x = dir * move_speed\n    if is_on_floor():\n        jumps_left = 2\n    if Input.is_action_just_pressed(\"ui_accept\") and jumps_left > 0:\n        velocity.y = jump_force\n        jumps_left -= 1\n    if Input.is_action_just_pressed(\"attack\"):\n        attack_area.swing()  # 交给 A09 的判定区\n\nfunc _update_state() -> void:\n    if _hurt_left > 0.0:\n        state = State.HURT\n    elif _dash_left > 0.0:\n        state = State.DASH\n    elif not is_on_floor():\n        state = State.JUMP if velocity.y < 0.0 else State.FALL\n    elif absf(velocity.x) > 10.0:\n        state = State.RUN\n    else:\n        state = State.IDLE\n```\n\n## 逐行拆解\n- 受击优先 —— 挨打那 0.4 秒直接跳过输入处理，玩家没法边挨打边跑。\n- 冲刺回 return —— 冲刺一旦开始就结束这一帧的移动处理，不会又走路又冲刺。\n- 重力放在最后统一加 —— 不管哪个状态都在掉，不会漏。\n- _update_state 只读 velocity —— 状态是「结果」，不是「指令」，所以放在移动之后算。\n\n## 三个动手实验\n- 把受击优先去掉，改成只有无敌时间，看挨打时还能不能跑。\n- 冲刺那个 return 删掉，看冲刺时按左右会怎样。\n- 给 HURT 状态加一个「击退不可打断」的标记，试试改手感。\n\n## 一句话记住\n组装看优先级：受击 > 冲刺 > 跳跃/移动；状态在移动之后算。\n\n## 常见错误\n- 在每个分支里都改 velocity.y，重力被加好几次。\n- 状态判断写在移动之前，用的是上一帧的 velocity。\n- 把攻击判定写在状态机之外，任何状态都能出手。\n\n## 它在完整功能里的位置\n这就是原功能2 的 PlayerController，A01–A10 全部在内，只是现在你知道每一行出自哪一课。\n"
 },
 {
  "id": "I01",
  "title": "拾取触发",
  "series": "功能3 背包",
  "stage": "2D",
  "category": "物品与背包",
  "lesson_no": 1,
  "tags": [
   "拾取",
   "Area2D",
   "body_entered",
   "碰一下就捡"
  ],
  "summary": "走到道具上就捡起来，只打印一句，先把「碰到谁」这件事搞明白",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n玩家走进道具的范围，道具消失并打印「捡到药水」。代码点：Area2D 的 body_entered 到底在什么时候触发、传进来的是什么。\n\n## 要建什么\n场景 pickup_demo.tscn：Player（CharacterBody2D，加 CollisionShape2D，Group 加 player），\nItem_Potion（Area2D，加 CollisionShape2D 和一个 Sprite2D）。脚本挂在 Item_Potion 上。\n\n## 完整代码\n```gdscript\nextends Area2D\n\nfunc _ready() -> void:\n    body_entered.connect(_on_body_entered)  # 有物体进范围就喊我\n\nfunc _on_body_entered(body: Node2D) -> void:\n    if not body.is_in_group(\"player\"):  # 只认玩家，别让怪物也来捡\n        return\n    print(\"捡到药水\")\n    queue_free()  # 从场景里删掉自己\n```\n\n## 逐行拆解\n- body_entered(body) —— 参数就是进来的那个节点，物理体才算，Area2D 不算。\n- is_in_group(\"player\") —— 用分组判断身份，比判断名字、比判断类型都稳定。\n- queue_free() —— 安全删除，等这一帧处理完才真正清掉，不会中途崩。\n- Area2D 的 monitoring —— 默认是开着的，不用手动开；关了就不会触发。\n\n## 三个动手实验\n- 把分组判断删掉，让一个怪物走过去，看会不会也被捡。\n- 把 queue_free 换成 visible = false，看道具是不是还在场景里。\n- 给 Player 的 CollisionShape2D 调小，看要多近才算碰到。\n\n## 一句话记住\n碰一下就捡：Area2D 收信号、认分组、删自己，三步。\n\n## 常见错误\n- 道具的 CollisionShape2D 没设形状，范围是空的，永远碰不到。\n- 玩家没有物理体（只用 Sprite2D），area_entered 才触发，body_entered 不触发。\n- 忘了删自己，道具一直躺在那儿反复捡。\n\n## 它在完整功能里的位置\n功能3 的第一课，后面 I02 给它加数据、I03 让它进背包。\n"
 },
 {
  "id": "I02",
  "title": "物品数据",
  "series": "功能3 背包",
  "stage": "2D",
  "category": "物品与背包",
  "lesson_no": 2,
  "tags": [
   "资源",
   "Resource",
   "@export",
   ".tres",
   "物品模板"
  ],
  "summary": "用一份 Resource 模板描述一件物品，检查器里新建 .tres，脚本只读字段",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n建一个物品模板，然后建两份具体物品，脚本读出来打印。代码点：Resource 是「数据」，脚本是「逻辑」，两者分开。\n\n## 要建什么\n新建脚本 item_data.gd（继承 Resource，class_name ItemData），然后在文件系统里右键新建资源，存成 potion.tres、stone.tres。\n\n## 完整代码\n```gdscript\nextends Resource\nclass_name ItemData  # 起个全局类名，新建资源时能选到它\n\n@export var item_id: String = \"\"  # 编号，存档和背包都用它认物品\n@export var display_name: String = \"未命名\"  # 显示名\n@export var icon_path: String = \"\"  # 图标路径\n@export var max_stack: int = 99  # 一格里最多叠几个\n@export var description: String = \"\"  # 描述\n\nfunc is_valid() -> bool:  # 简单自检，建资源时少填字段会立刻发现\n    return item_id != \"\" and display_name != \"\"\n```\n\n## 逐行拆解\n- extends Resource —— 资源能被保存成 .tres，也能被 load 出来，不像节点那样要挂场景。\n- class_name —— 有了它，新建资源时下拉框里才有 ItemData 这一项。\n- @export —— 每个字段都会出现在检查器里，填完保存就是一份数据。\n- item_id 必须填 —— 后面背包、存档全靠它认人，显示名可以改，编号不能改。\n\n## 三个动手实验\n- 建两份 .tres，脚本里 load(\"res://data/potion.tres\") 打印 item_id。\n- 故意把 item_id 留空，用 is_valid() 检查，看返回什么。\n- 把 max_stack 从 99 改成 1，试试药水还能不能叠。\n\n## 一句话记住\n物品的数据进资源，物品的行为进脚本，编号是唯一身份证。\n\n## 常见错误\n- 资源存在 res:// 之外，导出后丢失。\n- 用显示名当键，改了名字存档就找不到物品。\n- 每次用时都 load 一遍，浪费，应该开局集中加载。\n\n## 它在完整功能里的位置\nI02 给功能3 定下数据格式，I03 的堆叠、I05 的格子显示都读这份数据。\n"
 },
 {
  "id": "I03",
  "title": "堆叠",
  "series": "功能3 背包",
  "stage": "2D",
  "category": "物品与背包",
  "lesson_no": 3,
  "tags": [
   "堆叠",
   "字典",
   "add_item",
   "max_stack",
   "合并"
  ],
  "summary": "同一个物品捡多次只占一格，超过上限才另开一格",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n捡三个药水，背包里只出现一格「药水 ×3」。代码点：用字典记「编号→数量」，捡的时候先查有没有。\n\n## 要建什么\n不用建场景，新建脚本 bag_core.gd 挂在一个 Node 上试，或者直接注册成 autoload。\n\n## 完整代码\n```gdscript\nextends Node\n\nvar items: Dictionary = {}  # 编号 -> 数量，最简单的背包\n\nfunc add_item(item_id: String, count: int = 1, max_stack: int = 99) -> void:\n    var have: int = int(items.get(item_id, 0))  # 先看现在有几个\n    var room: int = max_stack - have  # 这一格还能塞多少\n    if room <= 0:\n        push_warning(\"格子满了：\" + item_id)\n        return\n    var real: int = mini(count, room)  # 能塞多少塞多少\n    items[item_id] = have + real\n    print(\"捡到 \", real, \" 个 \", item_id, \"，现在共 \", items[item_id])\n\nfunc count_of(item_id: String) -> int:\n    return int(items.get(item_id, 0))  # 没有就是 0，不报错\n```\n\n## 逐行拆解\n- 字典当背包 —— 键是编号，值是数量，查一次就知道有没有，比遍历数组快。\n- get(item_id, 0) —— 带默认值，物品不在背包里也不崩。\n- mini(count, room) —— 一次捡 5 个但只剩 2 个位置，就只进 2 个，别硬塞。\n- 满格先挡 —— 否则数量会超过上限，后面 UI 显示「99/99」还继续涨。\n\n## 三个动手实验\n- 连捡三次，看数量是不是 1、2、3。\n- 把 max_stack 改成 2，捡第三次，看警告和实际数量。\n- 加一个 remove_item(编号, 数量)，把数量减到 0 时会怎样。\n\n## 一句话记住\n背包就是一个字典：先 get 默认 0，算出还能塞多少，再合并。\n\n## 常见错误\n- 每捡一次就新开一格，三个药水占三格。\n- 忘了上限，数量涨到 999。\n- 用物品名当键，改名后同样的东西变两份。\n\n## 它在完整功能里的位置\nI03 是功能3 的数据心脏，I04 排序、I05 显示、I06 拖拽都在它上面。\n"
 },
 {
  "id": "I04",
  "title": "排序",
  "series": "功能3 背包",
  "stage": "2D",
  "category": "物品与背包",
  "lesson_no": 4,
  "tags": [
   "排序",
   "Array",
   "sort_custom",
   "比较函数"
  ],
  "summary": "点一下「按数量排」，背包里的东西从多到少重新排",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n把背包内容按数量从多到少排好。代码点：sort_custom 要的是一个「谁在前」的比较函数。\n\n## 要建什么\n沿用 bag_core.gd，加一个排序函数，测试数据先在 _ready 里塞几条。\n\n## 完整代码\n```gdscript\nextends Node\n\nvar items: Dictionary = {\"potion\": 3, \"stone\": 12, \"key\": 1}\n\nfunc sorted_list() -> Array:\n    var list: Array = []\n    for id in items:  # 字典本身没有顺序，先摊成数组\n        list.append({\"id\": id, \"count\": items[id]})\n    list.sort_custom(func(a, b): return a[\"count\"] > b[\"count\"])  # 大到小\n    return list\n\nfunc _ready() -> void:\n    for row in sorted_list():\n        print(row[\"id\"], \" x \", row[\"count\"])\n```\n\n## 逐行拆解\n- 摊成数组 —— 字典按插入顺序存，不能直接排，先转成「一条一条」的数组。\n- sort_custom(函数) —— 函数返回 true 表示 a 排在 b 前面。\n- a[\"count\"] > b[\"count\"] —— 大于号是从大到小，想反过来改成小于号。\n- 不动原字典 —— 排序只影响显示，背包数据本身顺序无所谓。\n\n## 三个动手实验\n- 把大于号改成小于号，看顺序反没反。\n- 改成按名字排：a[\"id\"] < b[\"id\"]，看字母顺序。\n- 给 sort_custom 加上「数量相同按名字排」的第二条件，试试多级排序。\n\n## 一句话记住\n排序 = 摊成数组 + 告诉它谁在前，原数据不动。\n\n## 常见错误\n- 直接对字典排序，报错。\n- 比较函数返回数字而不是 true/false。\n- 排完把原字典也改了，导致存档顺序乱。\n\n## 它在完整功能里的位置\nI04 是功能3 的「整理」按钮，和 I05 的刷新接上就成完整背包。\n"
 },
 {
  "id": "I05",
  "title": "格子刷新",
  "series": "功能3 背包",
  "stage": "2D",
  "category": "物品与背包",
  "lesson_no": 5,
  "tags": [
   "UI",
   "GridContainer",
   "格子",
   "刷新",
   "复用"
  ],
  "summary": "背包界面按数据生成格子，数量变了只改数字不重建格子",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n打开背包，看到格子按数据排好；捡了东西再打开，数字变新。代码点：格子要复用，不要每次清空重建。\n\n## 要建什么\n场景 bag_ui.tscn，根节点 CanvasLayer，下面 PanelContainer → GridContainer 改名 Grid（columns 设 4）。\n脚本挂 CanvasLayer。\n\n## 完整代码\n```gdscript\nextends CanvasLayer\n\n@onready var grid: GridContainer = $Panel/Grid\nvar _cells: Array[Button] = []  # 格子池，够用就不再建\n\nfunc refresh(rows: Array) -> void:\n    while _cells.size() < rows.size():  # 不够就补\n        var cell := Button.new()\n        cell.custom_minimum_size = Vector2(64, 64)\n        grid.add_child(cell)\n        _cells.append(cell)\n    for i in _cells.size():\n        var cell: Button = _cells[i]\n        cell.visible = i < rows.size()  # 多了藏起来，别删\n        if cell.visible:\n            cell.text = \"%s\\n%d\" % [rows[i][\"id\"], rows[i][\"count\"]]\n\nfunc _ready() -> void:\n    refresh([{\"id\": \"potion\", \"count\": 3}, {\"id\": \"stone\", \"count\": 12}])\n```\n\n## 逐行拆解\n- 池子 _cells —— 第一次建 2 个，之后变 3 个只补 1 个，不重复 new。\n- while 补格子 —— 用 while 而不是 for，因为要一直补到数量够。\n- visible 隐藏 —— 不用的格子藏起来，比 remove_child 省事，也不丢节点引用。\n- 刷新只改 text —— 数据变了改字，结构不变，界面不闪。\n\n## 三个动手实验\n- 把数据改成 5 条，看是不是只补 3 个格子。\n- 把 visible 换成 queue_free，再刷新一次，看会不会报「已释放对象」。\n- 在格子上挂 tooltip_text，鼠标停上去看提示。\n\n## 一句话记住\n界面格子是池子：不够就补，多了就藏，刷新只改内容。\n\n## 常见错误\n- 每次刷新先清空所有子节点，格子闪烁还掉帧。\n- 用 for 建格子但越界访问，直接崩。\n- 格子尺寸没设，叠成一堆看不清。\n\n## 它在完整功能里的位置\nI05 是功能3 的脸面，I06 在它上面加拖拽，ZI3 把它和单例连起来。\n"
 },
 {
  "id": "I06",
  "title": "拖拽换位",
  "series": "功能3 背包",
  "stage": "2D",
  "category": "物品与背包",
  "lesson_no": 6,
  "tags": [
   "拖拽",
   "交换",
   "数据对调",
   "格子"
  ],
  "summary": "把一格拖到另一格，两格内容互换；只做数据对调，不做花哨动画",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n按住一格拖到另一格松手，两边内容互换。代码点：拖拽在数据层就是「交换两个格子的内容」。\n\n## 要建什么\n沿用 bag_ui.tscn，加两个数组：格子内容和格子按钮，脚本换成本课的。\n\n## 完整代码\n```gdscript\nextends CanvasLayer\n\nvar slots: Array = [{\"id\": \"potion\", \"count\": 3}, {}, {\"id\": \"stone\", \"count\": 12}]\n# 空字典表示空格\n\nvar _drag_from: int = -1  # 从第几格开始拖，-1 表示没在拖\n\nfunc _ready() -> void:\n    for i in slots.size():\n        var cell := Button.new()\n        cell.custom_minimum_size = Vector2(64, 64)\n        cell.pressed.connect(_on_cell_pressed.bind(i))  # 点一下当作「拿起/放下」\n        add_child(cell)\n        _draw(cell, i)\n\nfunc _on_cell_pressed(index: int) -> void:\n    if _drag_from == -1:\n        _drag_from = index  # 第一次点：拿起\n        print(\"拿起第 \", index, \" 格\")\n        return\n    if _drag_from == index:\n        _drag_from = -1  # 点同一格：放回去\n        return\n    var tmp = slots[_drag_from]  # 三步交换\n    slots[_drag_from] = slots[index]\n    slots[index] = tmp\n    _drag_from = -1\n    for i in slots.size():\n        _draw(get_child(i), i)\n\nfunc _draw(cell: Button, index: int) -> void:\n    var row: Dictionary = slots[index]\n    cell.text = \"\" if row.is_empty() else \"%s\\n%d\" % [row[\"id\"], row[\"count\"]]\n```\n\n## 逐行拆解\n- 两次点击代替拖拽 —— 手机上更好点，桌面也能用；真拖拽要处理鼠标位置，先把逻辑跑通。\n- bind(i) —— 给信号额外带一个参数，回调就知道是哪一格。\n- 三步交换 —— 必须借一个临时变量，直接赋值会两边都变成同一个。\n- 空字典 —— 空格用 {}，判 is_empty 就能显示成空。\n\n## 三个动手实验\n- 把两步交换写成 a=b 再 b=a（不借临时变量），看两格是不是都空了。\n- 改成只有「同编号才合并」，不同编号就交换，做出堆叠合并。\n- 把两次点击换成真拖拽：加 _get_drag_data 和 _can_drop_data。\n\n## 一句话记住\n拖拽的本质是交换数据，界面只是重新画一遍。\n\n## 常见错误\n- 交换时忘了临时变量，两格都变成一样。\n- 交换后不刷新界面，数据对了但看着没变。\n- 拖拽状态没复位，下一次点击变成「从很远的地方拖过来」。\n\n## 它在完整功能里的位置\nI06 补齐功能3 的整理手感，ZI3 把 I01–I06 串成完整背包。\n"
 },
 {
  "id": "ZI3",
  "title": "背包组装",
  "series": "功能3 背包",
  "stage": "2D",
  "category": "物品与背包",
  "lesson_no": 7,
  "tags": [
   "组装",
   "autoload",
   "InventoryManager",
   "信号",
   "刷新"
  ],
  "summary": "把拾取、数据、堆叠、排序、刷新拼成一个背包单例，界面只负责听信号",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n把前六课拼起来：捡东西进背包、背包变了界面自动刷新、能排序能拖拽。代码点：数据单例发信号，界面订阅，两边互不查找。\n\n## 要建什么\ninventory_manager.gd 注册成 autoload；bag_ui.tscn 里挂界面脚本；Item_Potion 用 I01 的拾取脚本。\n\n## 完整代码\n```gdscript\nextends Node  # 背包单例\n\nsignal changed  # 背包变了，界面听着刷新\n\nvar items: Dictionary = {}  # 编号 -> 数量\n\nfunc add_item(item_id: String, count: int = 1, max_stack: int = 99) -> void:\n    var have: int = int(items.get(item_id, 0))\n    if have >= max_stack:\n        return  # 满了就不收，界面上给提示去\n    items[item_id] = mini(have + count, max_stack)\n    changed.emit()  # 只有一条路：改完就喊\n\nfunc remove_item(item_id: String, count: int = 1) -> bool:\n    var have: int = int(items.get(item_id, 0))\n    if have < count:\n        return false\n    if have == count:\n        items.erase(item_id)\n    else:\n        items[item_id] = have - count\n    changed.emit()\n    return true\n\nfunc count_of(item_id: String) -> int:\n    return int(items.get(item_id, 0))\n```\n\n```gdscript\nextends CanvasLayer  # 背包界面，挂 bag_ui\n\n@onready var grid: GridContainer = $Panel/Grid\n\nfunc _ready() -> void:\n    InventoryManager.changed.connect(_refresh)  # 订阅，不主动去问\n    _refresh()\n\nfunc _refresh() -> void:\n    for child in grid.get_children():\n        child.queue_free()  # 课里演示用，量大时改成 I05 的池子\n    for id in InventoryManager.items:\n        var cell := Button.new()\n        cell.text = \"%s ×%d\" % [id, InventoryManager.items[id]]\n        grid.add_child(cell)\n```\n\n## 逐行拆解\n- 单例持有数据 —— 场景切走再回来，背包内容还在，因为它在 autoload 里。\n- changed 信号 —— 增删改都只发这一个信号，界面不用知道是谁改的。\n- 界面只订阅 —— 没有「去背包里翻」的代码，耦合只有一根线。\n- 两段代码分工 —— 上面管数据，下面管显示，这就是以后所有系统的模板。\n\n## 三个动手实验\n- 把 changed.connect 删掉，捡东西后看界面是不是不刷新。\n- 把 autoload 注册去掉，看运行时报什么错。\n- 给 changed 加个参数（比如刚捡的编号），界面只刷那一格。\n\n## 一句话记住\n数据住单例、变化发信号、界面只订阅，这是所有系统的通用骨架。\n\n## 常见错误\n- 界面自己存一份物品列表，跟单例对不上。\n- 单例没注册 autoload，运行就报「标识符未声明」。\n- 每次刷新重建全部格子，物品多了卡顿。\n\n## 它在完整功能里的位置\n这就是原功能3 的 InventoryManager + InventoryUI，I01–I06 全部在里面，功能8 商店、功能10 装备都调它。\n"
 },
 {
  "id": "S01",
  "title": "写文件",
  "series": "功能4 存档",
  "stage": "2D",
  "category": "数据与存档",
  "lesson_no": 1,
  "tags": [
   "FileAccess",
   "写文件",
   "user目录",
   "存档"
  ],
  "summary": "把一句话写进本地文件，再读回来验证；先把 FileAccess 的开关搞懂",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n把「玩家在第几关」写进文件，再把文件读出来打印。代码点：FileAccess 的打开模式，写和读必须分开。\n\n## 要建什么\n新建脚本 file_demo.gd，挂任意 Node，运行一次就行。\n\n## 完整代码\n```gdscript\nextends Node\n\nconst PATH := \"user://save_test.txt\"  # 可写目录\n\nfunc _ready() -> void:\n    save_text(\"第 3 关\")\n    print(load_text())  # 打印：第 3 关\n\nfunc save_text(text: String) -> void:\n    var f := FileAccess.open(PATH, FileAccess.WRITE)  # 写模式，文件不存在会新建\n    if f == null:\n        push_warning(\"打不开文件：\" + str(FileAccess.get_open_error()))\n        return\n    f.store_string(text)  # 写字符串\n    f.close()  # 用完就关，别等自动回收\n\nfunc load_text() -> String:\n    if not FileAccess.file_exists(PATH):\n        return \"\"  # 第一次玩没有文件，给空串\n    var f := FileAccess.open(PATH, FileAccess.READ)\n    if f == null:\n        return \"\"\n    var text := f.get_as_text()  # 一次全读出来\n    f.close()\n    return text\n```\n\n## 逐行拆解\n- FileAccess.WRITE —— 写模式会覆盖整个文件，想追加用 READ_WRITE 或先读后写。\n- f == null —— 打不开是有可能的（目录不存在、被占用），一定要判。\n- store_string —— 写字符串；写数字用 store_var，但存档一般统一转字符串更省心。\n- close —— 不关会一直占着文件，下一次写可能失败。\n- file_exists —— 先判存在再读，比打开失败再兜底更清楚。\n\n## 三个动手实验\n- 连续存两次不同文字，看第二次是不是覆盖了第一次。\n- 把 PATH 改成 res://save.txt，看能不能写进去（导出后一定失败）。\n- 不调 close，紧接着再打开同一文件写，看有没有报错。\n\n## 一句话记住\n存文件三步：open 判空、store 写内容、close 收尾；读之前先 file_exists。\n\n## 常见错误\n- 用 res:// 存玩家数据，编辑时能写、导出后只读。\n- 不判 f == null，一崩就是「空实例」。\n- 忘了关文件，第二次写不进。\n\n## 它在完整功能里的位置\n功能4 的第一课：S02 把数据变成 JSON，S03 管多个文件，ZS4 拼成存档管理器。\n"
 },
 {
  "id": "S02",
  "title": "转JSON",
  "series": "功能4 存档",
  "stage": "2D",
  "category": "数据与存档",
  "lesson_no": 2,
  "tags": [
   "JSON",
   "字典",
   "序列化",
   "Dictionary"
  ],
  "summary": "把一组数据转成一行文本存起来，读的时候再变回字典",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n存一个字典（关卡、血量、金币），读回来还是字典。代码点：JSON 只能装基础类型，节点和对象不能塞进去。\n\n## 要建什么\n沿用 file_demo.gd，改成存字典。\n\n## 完整代码\n```gdscript\nextends Node\n\nconst PATH := \"user://save_test.json\"\n\nfunc _ready() -> void:\n    var data := {\"slot\": 1, \"level\": 3, \"health\": 24, \"gold\": 130}\n    save_data(data)\n    print(read_data())  # 打印键值对，顺序可能变，内容一样\n\nfunc save_data(data: Dictionary) -> void:\n    var f := FileAccess.open(PATH, FileAccess.WRITE)\n    if f == null:\n        return\n    f.store_string(JSON.stringify(data))  # 字典 -> 一行文本\n    f.close()\n\nfunc read_data() -> Dictionary:\n    if not FileAccess.file_exists(PATH):\n        return {}  # 空字典表示没存档\n    var f := FileAccess.open(PATH, FileAccess.READ)\n    if f == null:\n        return {}\n    var text := f.get_as_text()\n    f.close()\n    var parsed = JSON.parse_string(text)  # 文本 -> Variant\n    if typeof(parsed) != TYPE_DICTIONARY:\n        return {}  # 文件被改坏了，当没存档\n    return parsed\n```\n\n## 逐行拆解\n- JSON.stringify —— 字典、数组、数字、字符串、布尔都能转，节点和资源转不了。\n- parse_string 返回 Variant —— 可能返回 null，所以先判类型再用。\n- 判 TYPE_DICTIONARY —— 文件被人手动改坏，也别让游戏崩。\n- 键值对顺序会变 —— JSON 不保证顺序，别依赖「第一个是血量」。\n\n## 三个动手实验\n- 往字典里加一个 Vector2，看 stringify 后变成什么。\n- 手动把 json 文件改成一个乱字符串，看读的时候是不是安全返回空字典。\n- 把数字存成字符串（\"24\"），读回来当数字加 1，看会报什么。\n\n## 一句话记住\n存档就是字典转文本、文本转字典，中间全程判类型。\n\n## 常见错误\n- 直接存节点或资源，转 JSON 时丢数据。\n- 不判解析结果，文件坏了直接崩。\n- 用浮点存金币，越存越多小数位。\n\n## 它在完整功能里的位置\nS02 是功能4 的核心格式，所有槽位文件都是一个 JSON。\n"
 },
 {
  "id": "S03",
  "title": "槽位遍历",
  "series": "功能4 存档",
  "stage": "2D",
  "category": "数据与存档",
  "lesson_no": 3,
  "tags": [
   "DirAccess",
   "遍历",
   "槽位",
   "存档列表"
  ],
  "summary": "列出存档目录里所有存档文件，做成「槽位 1、2、3」的列表",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n扫描存档目录，把所有 save_数字.json 找出来，打印每个槽位的关卡和金币。代码点：DirAccess 怎么列文件、怎么按名字筛。\n\n## 要建什么\n先跑 S02 存两三个文件（可以手动改名模拟），然后运行本课。\n\n## 完整代码\n```gdscript\nextends Node\n\nconst DIR := \"user://\"  # 存档都放这儿\nconst PREFIX := \"save_slot\"\n\nfunc _ready() -> void:\n    var f := FileAccess.open(DIR + PREFIX + \"1.json\", FileAccess.WRITE)\n    if f:  # 先造两个存档做实验\n        f.store_string(JSON.stringify({\"level\": 3, \"gold\": 130}))\n        f.close()\n    for slot in list_slots():\n        print(\"槽位 \", slot[\"slot\"], \" 关卡 \", slot[\"level\"], \" 金币 \", slot[\"gold\"])\n\nfunc list_slots() -> Array:\n    var out: Array = []\n    var dir := DirAccess.open(DIR)  # 打开目录\n    if dir == null:\n        return out\n    for file_name in dir.get_files():  # 只列文件，不含子目录\n        if not file_name.begins_with(PREFIX) or not file_name.ends_with(\".json\"):\n            continue  # 不是存档就跳过\n        var text := FileAccess.get_file_as_string(DIR + file_name)\n        var data = JSON.parse_string(text)\n        if typeof(data) != TYPE_DICTIONARY:\n            continue  # 坏档跳过，不要让它毁掉整个列表\n        var num := file_name.trim_prefix(PREFIX).trim_suffix(\".json\")\n        out.append({\"slot\": int(num), \"level\": data.get(\"level\", 0), \"gold\": data.get(\"gold\", 0)})\n    out.sort_custom(func(a, b): return a[\"slot\"] < b[\"slot\"])  # 按槽位号排\n    return out\n```\n\n## 逐行拆解\n- DirAccess.open —— 打不开就返回 null，判一下更稳。\n- get_files —— 只列文件；子目录要用 get_directories。\n- 前缀 + 后缀双筛 —— 只认自己的命名规则，别的文件不碰。\n- trim_prefix/suffix —— 从文件名里抠出槽位号，命名规则必须统一。\n- 坏档 continue —— 一个坏文件不该让整个界面白屏。\n\n## 三个动手实验\n- 手动放一个 save_slot9.txt（后缀不对），看会不会被列出来。\n- 删掉一个存档，再列一遍，看列表少没少。\n- 把排序反过来（大到小），做「最新存档在上」。\n\n## 一句话记住\n列存档＝开目录、筛名字、读内容、排好序，坏档跳过。\n\n## 常见错误\n- 用 get_directories 找文件，永远空。\n- 命名规则不统一，抠不出槽位号。\n- 不排顺序，界面上的槽位乱跳。\n\n## 它在完整功能里的位置\nS03 是功能4 的选档界面数据源，ZS4 用它和 SaveManager 拼起来。\n"
 },
 {
  "id": "S04",
  "title": "读取与容错",
  "series": "功能4 存档",
  "stage": "2D",
  "category": "数据与存档",
  "lesson_no": 4,
  "tags": [
   "容错",
   "默认值",
   "版本",
   "缺字段"
  ],
  "summary": "存档缺字段、多字段、版本不一样时都能安全读出来，不崩",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n拿一份「不完整」的存档去读，程序照常跑。代码点：每个字段都用 get(键, 默认值) 读，别用方括号。\n\n## 要建什么\n沿用 S02 的文件，把内容改成只含 level 一个字段，模拟老版本存档。\n\n## 完整代码\n```gdscript\nextends Node\n\nfunc read_save() -> Dictionary:\n    var path := \"user://save_slot1.json\"\n    var def := {\"level\": 1, \"health\": 30, \"gold\": 0, \"version\": 1}  # 完整默认值\n    if not FileAccess.file_exists(path):\n        return def\n    var text := FileAccess.get_file_as_string(path)\n    var data = JSON.parse_string(text)\n    if typeof(data) != TYPE_DICTIONARY:\n        return def  # 文件坏了，拿默认值\n    for key in def:\n        if not data.has(key):\n            data[key] = def[key]  # 缺什么补什么\n    if int(data[\"version\"]) < 1:\n        data[\"version\"] = 1  # 老版本升上来，数据迁移就写在这\n    return data\n\nfunc _ready() -> void:\n    var d := read_save()\n    print(d[\"level\"], \" / \", d[\"gold\"], \" / 版本 \", d[\"version\"])\n```\n\n## 逐行拆解\n- 默认值字典 —— 一次写全，缺的字段照抄一行就补上，比每个字段写三元表达式清楚。\n- 遍历 def 的键 —— 不管存档多缺，跑完都完整。\n- 版本号 —— 以后改数据结构，靠它决定怎么迁移老存档。\n- 不直接 data[\"gold\"] —— 存档里没有这个键时方括号会崩。\n\n## 三个动手实验\n- 把存档文件删掉一个字段，看读出来是不是补上了默认值。\n- 多塞一个没用的字段，看会不会影响运行。\n- 把 version 改成 0，看迁移分支有没有跑。\n\n## 一句话记住\n读存档：先给一份完整默认值，缺的补、坏的兜、版本管迁移。\n\n## 常见错误\n- 用方括号读不存在的键，直接崩。\n- 升级加了新字段，老存档一读就报错。\n- 坏档不兜底，玩家一进游戏就黑屏。\n\n## 它在完整功能里的位置\nS04 让功能4 真正能上线：玩家换版本、存档被改，都还能进游戏。\n"
 },
 {
  "id": "ZS4",
  "title": "存档组装",
  "series": "功能4 存档",
  "stage": "2D",
  "category": "数据与存档",
  "lesson_no": 5,
  "tags": [
   "组装",
   "SaveManager",
   "SaveData",
   "多槽位",
   "自动存档"
  ],
  "summary": "把 S01–S04 拼成存档管理器：多槽位存读、坏档容错、自动存档",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n一套能直接用的存档管理器：存到指定槽位、读指定槽位、列出所有槽位、坏档不崩。代码点：为什么存档逻辑要收在一个单例里。\n\n## 要建什么\nsave_manager.gd 注册成 autoload。游戏里想存的时候调 SaveManager.save_game(1, 数据)。\n\n## 完整代码\n```gdscript\nextends Node  # 存档管理器，autoload\n\nsignal saved(slot: int)\nsignal loaded(slot: int)\n\nconst DIR := \"user://\"\nconst PREFIX := \"save_slot\"\n\nfunc slot_path(slot: int) -> String:\n    return DIR + PREFIX + str(slot) + \".json\"  # 命名统一，S03 才扫得到\n\nfunc save_game(slot: int, data: Dictionary) -> bool:\n    data[\"version\"] = 1  # 每次存都带上版本号\n    data[\"saved_at\"] = Time.get_datetime_string_from_system()  # 存档时间，界面上好显示\n    var f := FileAccess.open(slot_path(slot), FileAccess.WRITE)\n    if f == null:\n        push_warning(\"存档失败：\" + str(FileAccess.get_open_error()))\n        return false\n    f.store_string(JSON.stringify(data))\n    f.close()\n    saved.emit(slot)\n    return true\n\nfunc load_game(slot: int) -> Dictionary:\n    var def := {\"level\": 1, \"health\": 30, \"gold\": 0, \"version\": 1}\n    var path := slot_path(slot)\n    if not FileAccess.file_exists(path):\n        return def\n    var data = JSON.parse_string(FileAccess.get_file_as_string(path))\n    if typeof(data) != TYPE_DICTIONARY:\n        return def\n    for key in def:\n        if not data.has(key):\n            data[key] = def[key]  # 缺字段补默认值\n    loaded.emit(slot)\n    return data\n\nfunc has_save(slot: int) -> bool:\n    return FileAccess.file_exists(slot_path(slot))\n\nfunc delete_save(slot: int) -> void:\n    var path := slot_path(slot)\n    if FileAccess.file_exists(path):\n        DirAccess.remove_absolute(ProjectSettings.globalize_path(path))  # user:// 要转真路径\n```\n\n## 逐行拆解\n- 命名统一 —— slot_path 只在一处生成，S03 的扫描和这里永远对得上。\n- 版本号和时间 —— 存的时候顺手塞，读的时候就能显示「3 天前」。\n- 默认值字典 —— 读档容错只写一遍，所有槽位共用。\n- globalize_path —— DirAccess 删除要真实路径，user:// 是虚拟的。\n- 信号 saved/loaded —— 界面可以弹个「已保存」，不用到处传引用。\n\n## 三个动手实验\n- 存槽位 1、2 各一份不同数据，读槽位 2，确认读对了。\n- 删掉槽位 1 的文件再读，看是不是回到默认值。\n- 把 delete_save 里的 globalize_path 删掉，看删除还成不成功。\n\n## 一句话记住\n存档管理器只管四件事：路径统一、存带版本、读有默认、删要真路径。\n\n## 常见错误\n- 每个界面自己拼路径，命名一乱就找不到存档。\n- 读档不给默认值，老存档一读就崩。\n- 删除用 DirAccess.remove_absolute 却传 user://，静默失败。\n\n## 它在完整功能里的位置\n这就是原功能4 的 SaveManager，功能10 的装备、功能5 的任务都靠它一起存。\n"
 },
 {
  "id": "Q01",
  "title": "任务数据",
  "series": "功能5 任务",
  "stage": "2D",
  "category": "任务与引导",
  "lesson_no": 1,
  "tags": [
   "Resource",
   "任务模板",
   "目标",
   "奖励"
  ],
  "summary": "一份资源描述一个任务：要杀几只、给多少钱，脚本只读字段",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n建任务模板，做两个具体任务：杀 3 只狼、捡 5 块石头。代码点：任务内容全进资源，加任务不改代码。\n\n## 要建什么\nquest_data.gd（继承 Resource，class_name QuestData），然后在文件系统里新建 quest_wolf.tres、quest_stone.tres。\n\n## 完整代码\n```gdscript\nextends Resource\nclass_name QuestData\n\n@export var quest_id: String = \"\"  # 任务编号，唯一\n@export var title: String = \"未命名任务\"\n@export var description: String = \"\"\n@export var target_id: String = \"\"  # 要杀/要捡的东西的编号\n@export var target_count: int = 1  # 要几个\n@export_enum(\"kill\", \"collect\", \"talk\") var kind: String = \"kill\"  # 任务类型\n@export var reward_gold: int = 0\n@export var reward_item_id: String = \"\"  # 额外奖励物品，可空\n\nfunc summary() -> String:  # 给界面用的一句话\n    return \"%s（%d/%d）\" % [title, 0, target_count]\n```\n\n## 逐行拆解\n- target_id + target_count —— 任务不关心具体是狼还是石头，只认编号，通用。\n- kind —— 用枚举区分类型，以后加「护送」「采集」只加一项。\n- summary —— 把拼字符串的逻辑放资源里，界面不用重复写。\n- 奖励分金币和物品 —— 大部分任务都这样发，先留好口子。\n\n## 三个动手实验\n- 建两个任务，脚本 load 出来打印 title 和 target_count。\n- 把 kind 改成 collect，试着在代码里按类型分支。\n- 给 reward_item_id 留空，后面结算时判空跳过。\n\n## 一句话记住\n任务是一份数据：编号、目标、数量、奖励，四件事说清就行。\n\n## 常见错误\n- 任务写死在代码里，加一个任务要改五处。\n- target_id 跟物品/怪物编号对不上，永远完不成。\n- 奖励字段设计得太窄，只能发金币。\n\n## 它在完整功能里的位置\nQ01 给功能5 定格式，Q02 记进度、Q03 判完成、Q04 显示列表。\n"
 },
 {
  "id": "Q02",
  "title": "进度累加",
  "series": "功能5 任务",
  "stage": "2D",
  "category": "任务与引导",
  "lesson_no": 2,
  "tags": [
   "计数",
   "进度",
   "字典",
   "信号"
  ],
  "summary": "杀一只狼进度加一，只记在任务管理器里，界面听信号",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n怪物死掉时通知任务系统，狼的进度 0→1→2。代码点：进度用「任务编号→数量」的字典记，通知只走一个函数。\n\n## 要建什么\nquest_manager.gd 注册成 autoload，任务数据先写死在字典里，先不接资源。\n\n## 完整代码\n```gdscript\nextends Node\n\nsignal progress_changed(quest_id: String, current: int, target: int)\n\nvar quests: Dictionary = {\n    \"q_wolf\": {\"target_id\": \"wolf\", \"target_count\": 3, \"progress\": 0},\n    \"q_stone\": {\"target_id\": \"stone\", \"target_count\": 5, \"progress\": 0},\n}\n\nfunc report_kill(enemy_id: String) -> void:\n    for qid in quests:  # 每个任务都看一眼，是不是它要的\n        var q: Dictionary = quests[qid]\n        if q[\"target_id\"] != enemy_id:\n            continue  # 不是它要的，跳过\n        if q[\"progress\"] >= q[\"target_count\"]:\n            continue  # 已经完成了，不再加\n        q[\"progress\"] += 1\n        quests[qid] = q  # 写回字典\n        progress_changed.emit(qid, q[\"progress\"], q[\"target_count\"])\n\nfunc progress_of(qid: String) -> int:\n    return int(quests.get(qid, {}).get(\"progress\", 0))\n```\n\n## 逐行拆解\n- 遍历所有任务 —— 任务不多，直接全比一遍最省事；上百个任务再建索引。\n- target_id 比对 —— 怪物只需要喊「我死了，我是 wolf」，任务自己认领。\n- 满了不再加 —— 不然杀第 4 只狼进度变 4/3，界面很难看。\n- 写回字典 —— 字典是引用类型，但显式写回更不容易出错。\n- 发信号带三个参数 —— 界面拿到就知道显示什么，不用再查。\n\n## 三个动手实验\n- 手动调三次 report_kill(\"wolf\")，看输出 1/3、2/3、3/3。\n- 调 report_kill(\"slime\")，看有没有任务被推进。\n- 把 progress 改成从 1 开始，看会不会少一次。\n\n## 一句话记住\n进度就是一本账：谁死了喊一声，任务自己认领、自己加一。\n\n## 常见错误\n- 怪物直接改任务数据，耦合到没法维护。\n- 忘了封顶，进度超过目标。\n- 用数组存任务，查找要遍历两遍。\n\n## 它在完整功能里的位置\nQ02 是功能5 的核心，Q03 在它上面判完成、发奖励。\n"
 },
 {
  "id": "Q03",
  "title": "完成判定",
  "series": "功能5 任务",
  "stage": "2D",
  "category": "任务与引导",
  "lesson_no": 3,
  "tags": [
   "完成",
   "判定",
   "奖励",
   "只发一次"
  ],
  "summary": "进度满了就标记完成、发奖励，而且只发一次",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n任务进度到 3/3 时，标记完成、给 50 金币，再杀也不重复给。代码点：用状态位保证奖励只发一次。\n\n## 要建什么\n沿用 quest_manager.gd，加完成状态和奖励发放。\n\n## 完整代码\n```gdscript\nextends Node\n\nsignal quest_completed(quest_id: String)\n\nvar quests: Dictionary = {\n    \"q_wolf\": {\"target_id\": \"wolf\", \"target_count\": 3, \"progress\": 0,\n               \"reward_gold\": 50, \"done\": false},\n}\n\nfunc report_kill(enemy_id: String) -> void:\n    for qid in quests:\n        var q: Dictionary = quests[qid]\n        if q[\"target_id\"] != enemy_id or q[\"done\"]:\n            continue  # 不是它要的、或者已完成，都跳过\n        q[\"progress\"] = mini(int(q[\"progress\"]) + 1, int(q[\"target_count\"]))\n        quests[qid] = q\n        if q[\"progress\"] >= q[\"target_count\"]:\n            _complete(qid)  # 刚好满，结算\n\nfunc _complete(qid: String) -> void:\n    var q: Dictionary = quests[qid]\n    if q[\"done\"]:\n        return  # 双保险：已完成就不再发\n    q[\"done\"] = true\n    quests[qid] = q\n    EconomyManager.add_gold(int(q[\"reward_gold\"]))  # 走功能8 的发钱接口\n    quest_completed.emit(qid)\n    print(\"任务完成：\", qid, \"，奖励 \", q[\"reward_gold\"])\n```\n\n## 逐行拆解\n- done 标记 —— 奖励只认这个标记，不认进度，最可靠。\n- mini 封顶 —— 保证进度不会超过目标。\n- 先标记再发钱 —— 万一发钱那步出错抛异常，也不会下次再发一遍。\n- 单一入口 _complete —— 以后加「任务链解锁下一环」只改这里。\n\n## 三个动手实验\n- 杀满 3 只后再杀，看金币有没有再涨。\n- 把 done 判断删掉，看会不会重复发奖励。\n- 在 _complete 里再加一句「解锁下一个任务」，试试任务链。\n\n## 一句话记住\n完成判定看进度满没满，奖励发放看 done 标记，两个分开。\n\n## 常见错误\n- 用进度是否等于目标判断完成，进度超了就永远不触发。\n- 奖励写在 report 里，一次击杀触发两次。\n- 完成后不置标记，重进游戏又发一次。\n\n## 它在完整功能里的位置\nQ03 让功能5 有了反馈闭环，Q04 把进度和完成显示在界面上。\n"
 },
 {
  "id": "Q04",
  "title": "任务列表",
  "series": "功能5 任务",
  "stage": "2D",
  "category": "任务与引导",
  "lesson_no": 4,
  "tags": [
   "UI",
   "列表",
   "进度条",
   "信号刷新"
  ],
  "summary": "屏幕上挂一个任务列表，进度变了自动刷新，完成后打勾变灰",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n右上角一个小列表，显示任务名和 1/3、完成后变灰打勾。代码点：界面订阅信号，收到就刷对应那一行。\n\n## 要建什么\n场景 quest_ui.tscn，根节点 CanvasLayer，下面 VBoxContainer 改名 List。脚本挂 CanvasLayer。\n\n## 完整代码\n```gdscript\nextends CanvasLayer\n\n@onready var list: VBoxContainer = $List\n\nfunc _ready() -> void:\n    QuestManager.progress_changed.connect(_on_progress)\n    QuestManager.quest_completed.connect(_on_completed)\n    _rebuild()  # 开局先画一遍\n\nfunc _rebuild() -> void:\n    for child in list.get_children():\n        child.queue_free()\n    for qid in QuestManager.quests:\n        var q: Dictionary = QuestManager.quests[qid]\n        var row := Label.new()\n        row.name = qid  # 用任务编号当节点名，方便后面找\n        row.text = \"%s  %d/%d\" % [qid, q[\"progress\"], q[\"target_count\"]]\n        if q[\"done\"]:\n            row.modulate = Color(0.6, 0.6, 0.6)  # 完成后变灰\n        list.add_child(row)\n\nfunc _on_progress(qid: String, current: int, target: int) -> void:\n    var row := list.get_node_or_null(qid) as Label\n    if row == null:\n        return  # 这一行还没建，等重建\n    row.text = \"%s  %d/%d\" % [qid, current, target]\n\nfunc _on_completed(qid: String) -> void:\n    var row := list.get_node_or_null(qid) as Label\n    if row != null:\n        row.modulate = Color(0.6, 0.6, 0.6)\n        row.text = row.text + \"  √\"\n```\n\n## 逐行拆解\n- 用 qid 当节点名 —— 刷新时能直接按名字找到那一行，不用遍历。\n- 只改一行 —— 进度变了只动对应 Label，不整表重建。\n- modulate 变灰 —— 成本最低的「已完成」视觉提示。\n- get_node_or_null —— 节点可能还没建，返回 null 而不是报错。\n\n## 三个动手实验\n- 把「只改一行」改成整表重建，任务多了看有没有闪。\n- 给完成的 Label 加删除线（用 RichTextLabel 或 theme），试试更好看的效果。\n- 加一个「隐藏已完成」的按钮，切换过滤。\n\n## 一句话记住\n列表刷新要精确到一行：按编号找节点，只改那一行。\n\n## 常见错误\n- 每次刷新重建全部，界面闪烁。\n- 用下标当节点名，任务顺序一变就刷错行。\n- 信号连了两次，一行显示两遍文字。\n\n## 它在完整功能里的位置\nQ04 是功能5 的界面，ZQ5 把它和怪物死亡、奖励结算串成完整任务系统。\n"
 },
 {
  "id": "ZQ5",
  "title": "任务组装",
  "series": "功能5 任务",
  "stage": "2D",
  "category": "任务与引导",
  "lesson_no": 5,
  "tags": [
   "组装",
   "QuestManager",
   "任务链",
   "接怪物死亡"
  ],
  "summary": "把任务数据、进度、完成、列表拼成一套任务系统，并接上怪物死亡",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n完整任务系统：接任务、杀怪推进、完成发奖、界面自动刷新。代码点：任务系统只跟「事件」打交道，不跟怪物节点打交道。\n\n## 要建什么\nquest_manager.gd（autoload）、quest_ui.tscn、怪物死亡时调 QuestManager.report_kill(\"wolf\")。\n\n## 完整代码\n```gdscript\nextends Node  # 任务管理器，autoload\n\nsignal progress_changed(qid: String, current: int, target: int)\nsignal quest_completed(qid: String)\n\nconst QUEST_DIR := \"res://data/quests/\"  # 任务资源目录\nvar quest_defs: Dictionary = {}  # 编号 -> QuestData\nvar progress: Dictionary = {}  # 编号 -> 当前进度\nvar done: Dictionary = {}  # 编号 -> 是否完成\nvar active: Array = []  # 已接的任务列表\n\nfunc _ready() -> void:\n    for file in DirAccess.get_files_at(QUEST_DIR):\n        if not file.ends_with(\".tres\") and not file.ends_with(\".res\"):\n            continue\n        var res := load(QUEST_DIR + file)\n        if res is QuestData and res.quest_id != \"\":\n            quest_defs[res.quest_id] = res  # 开局把任务全读进来\n\nfunc accept(qid: String) -> bool:\n    if not quest_defs.has(qid) or active.has(qid):\n        return false\n    active.append(qid)\n    progress[qid] = 0\n    done[qid] = false\n    progress_changed.emit(qid, 0, int(quest_defs[qid].target_count))\n    return true\n\nfunc report_event(kind: String, target_id: String) -> void:\n    for qid in active:  # 只推进已接的任务\n        var def: QuestData = quest_defs[qid]\n        if def.kind != kind or def.target_id != target_id or done[qid]:\n            continue\n        progress[qid] = mini(int(progress[qid]) + 1, def.target_count)\n        progress_changed.emit(qid, int(progress[qid]), def.target_count)\n        if int(progress[qid]) >= def.target_count:\n            _complete(qid)\n\nfunc _complete(qid: String) -> void:\n    if done[qid]:\n        return\n    done[qid] = true\n    var def: QuestData = quest_defs[qid]\n    EconomyManager.add_gold(def.reward_gold)  # 发钱\n    if def.reward_item_id != \"\":\n        InventoryManager.add_item(def.reward_item_id, def.reward_item_id, \"\", 1)  # 发物品\n    quest_completed.emit(qid)\n```\n\n## 逐行拆解\n- 三个字典分工 —— 定义（不变）、进度（会变）、完成（只翻一次），各管一件事。\n- accept 才进 active —— 没接的任务不推进，玩家不会被「自动完成」困惑。\n- report_event(kind, target) —— 怪物只报「我死了、我是 wolf」，任务系统自己匹配。\n- 完成时同时发钱发物品 —— 奖励逻辑集中在一处，别散到界面。\n\n## 三个动手实验\n- 任务没接就杀怪，看进度会不会动。\n- 故意把 reward_item_id 填一个不存在的编号，看发物品会不会报错。\n- 加第二个任务同一个目标，看一次击杀能不能同时推进两个。\n\n## 一句话记住\n任务系统只认事件：谁、发生了什么。节点不用知道任务存在。\n\n## 常见错误\n- 怪物脚本里直接改任务进度，改成灾难。\n- 未接任务也推进，玩家莫名其妙完成。\n- 奖励发在界面按钮上，点了两次发两份。\n\n## 它在完整功能里的位置\n这就是原功能5 的 QuestManager，跟功能6 的怪物死亡、功能8 的金币、功能3 的背包全部接上。\n"
 },
 {
  "id": "E01",
  "title": "巡逻",
  "series": "功能6 怪物AI",
  "stage": "2D",
  "category": "敌人与AI",
  "lesson_no": 1,
  "tags": [
   "巡逻",
   "往返",
   "位置判断",
   "速度"
  ],
  "summary": "怪物在两个点之间来回走，走到头就掉头",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n一只怪在两块石头之间来回走。代码点：怎么用「距离小于一点」判断到达，然后反转方向。\n\n## 要建什么\n场景 patrol_demo.tscn：Enemy（CharacterBody2D，加 Sprite2D、CollisionShape2D），脚本挂 Enemy。地板随便铺一段。\n\n## 完整代码\n```gdscript\nextends CharacterBody2D\n\n@export var move_speed: float = 80.0\n@export var left_x: float = 100.0  # 左边界的 x\n@export var right_x: float = 400.0  # 右边界的 x\n\nvar _dir: float = 1.0  # 1 往右，-1 往左\n\nfunc _physics_process(delta: float) -> void:\n    if global_position.x <= left_x:\n        _dir = 1.0  # 到左边界，改往右\n    elif global_position.x >= right_x:\n        _dir = -1.0  # 到右边界，改往左\n    velocity.x = _dir * move_speed  # 用方向乘速度\n    velocity.y += 980.0 * delta  # 重力，免得飘着\n    move_and_slide()\n```\n\n## 逐行拆解\n- 用全局 x 判断 —— 边界是世界坐标，跟父节点无关，不会因为挪动父节点就失效。\n- _dir 只取 1 或 -1 —— 方向只有两种，别存角度。\n- 速度用乘 —— 方向 × 速度，改速度不用改方向。\n- 先判边界再给速度 —— 顺序反了会多走一段才掉头。\n\n## 三个动手实验\n- 把 right_x 改小，看掉头点是不是提前了。\n- 删掉重力那行，看怪物是不是浮在空中。\n- 把 _dir 改成随机 ±1，做成乱走。\n\n## 一句话记住\n巡逻就是两条边界 + 一个方向值，碰边就翻。\n\n## 常见错误\n- 用 position 判边界，父节点一挪就出错。\n- 边界判断用 == 精确相等，永远不触发。\n- 忘了重力，怪物飘着走。\n\n## 它在完整功能里的位置\nE01 是功能6 的第一层，E02 在它上面加「发现玩家」。\n"
 },
 {
  "id": "E02",
  "title": "发现玩家",
  "series": "功能6 怪物AI",
  "stage": "2D",
  "category": "敌人与AI",
  "lesson_no": 2,
  "tags": [
   "距离判定",
   "视野",
   "分组",
   "玩家"
  ],
  "summary": "玩家走进 200 像素内，怪物打印「看见你了」；只判距离，先不追",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n算出怪物和玩家的距离，近了就发现。代码点：向量减法加长度就是距离，别自己算平方。\n\n## 要建什么\n沿用 patrol_demo.tscn，场景里加 Player（CharacterBody2D，分组 player），怪物脚本加检测。\n\n## 完整代码\n```gdscript\nextends CharacterBody2D\n\n@export var sight_range: float = 200.0  # 视野半径\n\nvar player: Node2D = null\n\nfunc _ready() -> void:\n    var list := get_tree().get_nodes_in_group(\"player\")  # 按分组找玩家\n    if not list.is_empty():\n        player = list[0]\n\nfunc _physics_process(_delta: float) -> void:\n    if player == null:\n        return\n    var to_player: Vector2 = player.global_position - global_position  # 指向玩家\n    if to_player.length() <= sight_range:\n        print(\"看见你了，距离 \", snappedf(to_player.length(), 0.1))\n```\n\n## 逐行拆解\n- 分组找玩家 —— 不写死路径，玩家换场景也能找得到。\n- 向量减法 —— 得到「从怪指向玩家」的向量，长度就是距离。\n- length() 而不是 length_squared —— 比较一次两次无所谓，别为了省一点可读性。\n- snappedf —— 打印时压一下小数，看日志清爽。\n\n## 三个动手实验\n- 把 sight_range 改成 50，看要多近才触发。\n- 把 length() 换成 length_squared()，比较值改成 range*range，看结果对不对。\n- 加一个「背后看不见」的判断：用 to_player.x 的符号跟朝向比。\n\n## 一句话记住\n发现玩家 = 向量减法求方向，length 求距离，跟视野半径比大小。\n\n## 常见错误\n- 用 global_position.x 相减只算水平距离，斜着站就漏判。\n- 玩家不在分组里，永远找不到。\n- 每帧都 get_nodes_in_group，浪费，放到 _ready。\n\n## 它在完整功能里的位置\nE02 让功能6 的怪「有眼睛」，E03 让它真的追过来。\n"
 },
 {
  "id": "E03",
  "title": "追击",
  "series": "功能6 怪物AI",
  "stage": "2D",
  "category": "敌人与AI",
  "lesson_no": 3,
  "tags": [
   "追击",
   "归一化",
   "朝向",
   "速度"
  ],
  "summary": "看见玩家就朝玩家走，速度固定，不会越追越慢或越快",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n发现玩家后，怪物朝玩家直线追过去，保持固定速度。代码点：方向向量归一化之后乘速度，距离远近都不影响速度。\n\n## 要建什么\n沿用 E02 的场景，把打印换成追击移动。\n\n## 完整代码\n```gdscript\nextends CharacterBody2D\n\n@export var patrol_speed: float = 80.0\n@export var chase_speed: float = 140.0\n@export var sight_range: float = 200.0\n@export var stop_range: float = 40.0  # 贴近了就停下，别贴着抖\n\nvar player: Node2D = null\nvar _chasing: bool = false\n\nfunc _ready() -> void:\n    var list := get_tree().get_nodes_in_group(\"player\")\n    if not list.is_empty():\n        player = list[0]\n\nfunc _physics_process(delta: float) -> void:\n    if player == null:\n        return\n    var to_player: Vector2 = player.global_position - global_position\n    var dist: float = to_player.length()\n    _chasing = dist <= sight_range  # 视野内就追\n    if _chasing and dist > stop_range:\n        var dir: Vector2 = to_player / dist  # 归一化，只留方向\n        velocity.x = dir.x * chase_speed\n    else:\n        velocity.x = 0.0\n    velocity.y += 980.0 * delta\n    move_and_slide()\n```\n\n## 逐行拆解\n- to_player / dist —— 归一化最简单写法，长度变成 1。\n- stop_range —— 不加这一条，怪物会绕着玩家来回抖。\n- chase_speed 单独一个值 —— 追击比巡逻快，手感立刻不一样。\n- 只给 x 速度 —— 2D 横版不用管 y，纵向交给重力。\n\n## 三个动手实验\n- 把 / dist 删掉，看远距离时怪物是不是瞬间冲过来。\n- 把 stop_range 改成 0，看贴近时的抖动。\n- 用 dir * chase_speed 换成 Vector2，试试 3D 或俯视角的写法。\n\n## 一句话记住\n追击 = 归一化方向 + 乘固定速度 + 贴脸就停。\n\n## 常见错误\n- 方向不归一化，速度随距离变化。\n- 不设停止距离，怪物跟玩家挤在一起抖。\n- 每帧重新找玩家，浪费性能。\n\n## 它在完整功能里的位置\nE03 是功能6 的核心行为，E04 加攻击、E05 用状态机把巡逻和追击统一。\n"
 },
 {
  "id": "E04",
  "title": "攻击冷却",
  "series": "功能6 怪物AI",
  "stage": "2D",
  "category": "敌人与AI",
  "lesson_no": 4,
  "tags": [
   "攻击",
   "冷却",
   "计时",
   "距离"
  ],
  "summary": "贴身就攻击，每 1.2 秒最多一次；冷却用倒计时减 delta",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n怪物贴近玩家就掉血，但不会每帧都打。代码点：冷却就是「剩余时间减 delta，减到 0 才允许再一次」。\n\n## 要建什么\n沿用 E03 的场景，玩家挂一个 take_damage(amount) 打印掉血。\n\n## 完整代码\n```gdscript\nextends CharacterBody2D\n\n@export var attack_range: float = 48.0\n@export var attack_damage: int = 6\n@export var attack_cooldown: float = 1.2  # 每 1.2 秒最多打一次\n\nvar player: Node2D = null\nvar _cd_left: float = 0.0\n\nfunc _ready() -> void:\n    var list := get_tree().get_nodes_in_group(\"player\")\n    if not list.is_empty():\n        player = list[0]\n\nfunc _physics_process(delta: float) -> void:\n    _cd_left = maxf(0.0, _cd_left - delta)  # 冷却自己走\n    if player == null:\n        return\n    var dist: float = (player.global_position - global_position).length()\n    if dist <= attack_range and _cd_left <= 0.0:\n        player.take_damage(attack_damage)  # 结算伤害\n        _cd_left = attack_cooldown  # 重置冷却\n```\n\n## 逐行拆解\n- maxf(0, ...) —— 冷却不会变负数，省一次判断。\n- 先减冷却再判 —— 保证计时逻辑每帧都在跑，不依赖玩家在哪。\n- 冷却重置放在攻击后 —— 攻击失败也照样进冷却，防止卡帧连打。\n- take_damage 是接口 —— 玩家只需提供这个方法，怪物不需要知道玩家怎么实现的。\n\n## 三个动手实验\n- 把冷却改成 0.2，站旁边看掉血速度。\n- 把冷却判断删掉，看一帧掉几次血。\n- 用 Timer 节点替代倒计时，比较两种写法。\n\n## 一句话记住\n冷却用剩余时间：每帧减 delta，归零才能再出手。\n\n## 常见错误\n- 冷却写在攻击内部，不攻击时就不减，永远回不来。\n- 用 Timer 每次攻击都新建一个，节点越堆越多。\n- 判定距离用平方比较却没平方半径，永远不触发。\n\n## 它在完整功能里的位置\nE04 给功能6 补上威胁，E05 把巡逻、追击、攻击统一进状态机。\n"
 },
 {
  "id": "E05",
  "title": "状态机重构",
  "series": "功能6 怪物AI",
  "stage": "2D",
  "category": "敌人与AI",
  "lesson_no": 5,
  "tags": [
   "状态机",
   "巡逻",
   "追击",
   "攻击",
   "重构"
  ],
  "summary": "把散在 if 里的行为收成 PATROL、CHASE、ATTACK 三个状态，一眼看清怪物在干嘛",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n用状态机重写怪物：平时巡逻，看见追，贴身打。代码点：状态决定行为，行为不再互相打脸。\n\n## 要建什么\n沿用 E01–E04 的场景，脚本换成状态机版。\n\n## 完整代码\n```gdscript\nextends CharacterBody2D\n\nenum State { PATROL, CHASE, ATTACK }\nvar state: State = State.PATROL\n\n@export var patrol_speed: float = 80.0\n@export var chase_speed: float = 140.0\n@export var sight_range: float = 200.0\n@export var attack_range: float = 48.0\n@export var attack_cooldown: float = 1.2\n\nvar player: Node2D = null\nvar _dir: float = 1.0\nvar _cd_left: float = 0.0\n\nfunc _physics_process(delta: float) -> void:\n    _cd_left = maxf(0.0, _cd_left - delta)\n    var dist := 9999.0\n    if player != null:\n        dist = (player.global_position - global_position).length()\n    state = _decide(dist)  # 先决定现在是什么状态\n    match state:  # 再按状态干活\n        State.PATROL: _do_patrol()\n        State.CHASE: _do_chase(dist)\n        State.ATTACK: _do_attack(dist)\n    velocity.y += 980.0 * delta\n    move_and_slide()\n\nfunc _decide(dist: float) -> State:\n    if dist <= attack_range and _cd_left <= 0.0:\n        return State.ATTACK\n    if dist <= sight_range:\n        return State.CHASE\n    return State.PATROL\n\nfunc _do_patrol() -> void:\n    if global_position.x <= 100.0: _dir = 1.0\n    elif global_position.x >= 400.0: _dir = -1.0\n    velocity.x = _dir * patrol_speed\n\nfunc _do_chase(dist: float) -> void:\n    var to_p: Vector2 = player.global_position - global_position\n    if dist > 40.0:\n        velocity.x = (to_p / dist).x * chase_speed  # 归一化后乘速度\n\nfunc _do_attack(dist: float) -> void:\n    velocity.x = 0.0  # 攻击时站住\n    if player != null and dist <= attack_range:\n        player.take_damage(6)\n        _cd_left = attack_cooldown\n```\n\n## 逐行拆解\n- 先 decide 再执行 —— 状态判断集中一处，读代码不用满篇找条件。\n- match 分支 —— 每个状态一个函数，短到能一眼看完。\n- 攻击状态只在冷却好且贴身时进 —— 打完自动掉回追击。\n- 重力放最后统一加 —— 三个状态都不漏。\n\n## 三个动手实验\n- 加一个 FLEE 状态：血量低于 30% 时背向玩家跑。\n- 把 decide 里的顺序调换，看优先级变了之后手感。\n- 在 state 变化时 print 旧状态→新状态，跑一圈看日志。\n\n## 一句话记住\n状态机让行为互斥：一个时刻只有一个状态，一段代码只干一件事。\n\n## 常见错误\n- 状态判断和移动写在一起，改一个影响三个行为。\n- 状态切换没有优先级，攻击和追击同时成立。\n- 攻击状态里还在移动，怪物边打边滑。\n\n## 它在完整功能里的位置\nE05 就是功能6 的 Boss 雏形，ZE6 再把它和导航、动画接起来。\n"
 },
 {
  "id": "ZE6",
  "title": "怪物AI组装",
  "series": "功能6 怪物AI",
  "stage": "2D",
  "category": "敌人与AI",
  "lesson_no": 6,
  "tags": [
   "组装",
   "状态机",
   "导航",
   "动画",
   "死亡"
  ],
  "summary": "把巡逻、追击、攻击拼成能上场的敌人，并接上动画、导航和死亡掉金币",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n一套能直接用的敌人：会巡逻、会追、会打、会死、死了掉金币。代码点：敌人只对外暴露「受伤」和「死亡信号」，其余自己管。\n\n## 要建什么\nEnemy（CharacterBody2D + Sprite2D + CollisionShape2D + AnimationPlayer + Hurtbox Area2D），脚本挂 Enemy。\n如果要绕墙，子节点加 NavigationAgent2D，敌人进 NavigationRegion2D 的范围。\n\n## 完整代码\n```gdscript\nextends CharacterBody2D\n\nenum State { PATROL, CHASE, ATTACK, DEAD }\nvar state: State = State.PATROL\n\nsignal died(enemy_id: String, gold: int)  # 死亡只发这一个信号\n\n@export var enemy_id: String = \"wolf\"\n@export var health: int = 20\n@export var drop_gold: int = 12\n@export var chase_speed: float = 140.0\n@export var sight_range: float = 220.0\n@export var attack_range: float = 48.0\n\n@onready var anim: AnimationPlayer = $AnimationPlayer\n@onready var agent: NavigationAgent2D = $NavigationAgent2D\nvar player: Node2D = null\n\nfunc _ready() -> void:\n    var list := get_tree().get_nodes_in_group(\"player\")\n    if not list.is_empty():\n        player = list[0]\n\nfunc take_damage(amount: int, _from: Vector2) -> void:\n    if state == State.DEAD:\n        return  # 尸体不再挨打\n    health -= amount\n    anim.play(\"hurt\")\n    if health <= 0:\n        _die()\n\nfunc _die() -> void:\n    state = State.DEAD\n    anim.play(\"die\")\n    died.emit(enemy_id, drop_gold)  # 谁爱听谁听\n    set_deferred(\"monitoring\", false)  # 关掉受击检测\n    queue_free()  # 简单粗暴：直接消失\n\nfunc _physics_process(delta: float) -> void:\n    if state == State.DEAD or player == null:\n        return\n    var dist: float = (player.global_position - global_position).length()\n    if dist <= attack_range:\n        state = State.ATTACK\n        anim.play(\"attack\")\n        velocity.x = 0.0\n    elif dist <= sight_range:\n        state = State.CHASE\n        agent.target_position = player.global_position  # 让导航算路\n        var next := agent.get_next_path_position()\n        var dir := (next - global_position).normalized()\n        velocity.x = dir.x * chase_speed\n        anim.play(\"run\")\n    velocity.y += 980.0 * delta\n    move_and_slide()\n```\n\n## 逐行拆解\n- died 信号 —— 死亡时对外只发编号和金币，掉落实现在别处，敌人不管背包。\n- state == DEAD 早返回 —— 死了就不再跑 AI，省性能也避免尸体打人。\n- set_deferred(\"monitoring\", false) —— 物理回调里不能直接改，延迟一帧才安全。\n- agent.target_position + get_next_path_position —— 导航的标准两行，先设目标再取下一步。\n- anim.play 每帧调用 —— Godot 内部会判重，不会重头播。\n\n## 三个动手实验\n- 删掉 set_deferred 换成直接赋值，看会不会报「物理查询中不能改」。\n- 把导航两行删掉，改成直线追，对比绕不绕得开墙。\n- 在 died 信号上接一段「金币 +12」，看数据怎么流到经济系统。\n\n## 一句话记住\n敌人对外只报两件事：我受伤、我死了；其余行为自己关起门来做。\n\n## 常见错误\n- 死亡后忘了关检测，玩家还能打到空气。\n- 导航目标每帧设，路径算不过来会卡。\n- 直接在 died 里加钱加物品，敌人跟经济系统绑死。\n\n## 它在完整功能里的位置\n这就是原功能6 的敌人，功能5 的任务、功能8 的金币、功能7 的技能命中全接在它身上。\n"
 },
 {
  "id": "K01",
  "title": "冷却计时",
  "series": "功能7 技能系统",
  "stage": "2D",
  "category": "战斗与技能",
  "lesson_no": 1,
  "tags": [
   "冷却",
   "计时",
   "数组",
   "按键"
  ],
  "summary": "按 Q 放一次技能，两秒内按不出去，冷却条一直在走",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n一个技能有冷却：按 Q 触发，之后 2 秒内再按没反应。代码点：冷却就是每个槽一个「剩余秒数」，每帧减 delta。\n\n## 要建什么\n场景 skill_demo.tscn，根节点 Node2D，脚本挂上去。输入映射里加 skill_1 绑 Q。\n\n## 完整代码\n```gdscript\nextends Node2D\n\nconst CD_MAX := 2.0  # 冷却两秒\nvar cd_left: float = 0.0  # 剩余冷却\n\nfunc _process(delta: float) -> void:\n    cd_left = maxf(0.0, cd_left - delta)  # 每帧自己减\n    if Input.is_action_just_pressed(\"skill_1\"):\n        cast()\n\nfunc cast() -> void:\n    if cd_left > 0.0:\n        print(\"冷却中，还剩 \", snappedf(cd_left, 0.1), \" 秒\")\n        return  # 冷却没好，直接挡掉\n    print(\"放技能！\")\n    cd_left = CD_MAX  # 放完立刻开始转\n\nfunc cd_ratio() -> float:\n    return cd_left / CD_MAX  # 0 到 1，冷却条直接用这个值\n```\n\n## 逐行拆解\n- 先减冷却再判输入 —— 保证冷却一直在走，跟有没有按键无关。\n- 挡在 cast 里面 —— 所有施放入口都过这道门，不会漏。\n- 放完才设冷却 —— 设太早，失败的施放也会进冷却。\n- cd_ratio —— 界面只要一个 0 到 1 的比例，不用知道内部单位。\n\n## 三个动手实验\n- 把 CD_MAX 改成 0.5，连按看频率。\n- 把冷却重置放在「打印放技能」之前，看有没有区别。\n- 加三个槽（数组存三个冷却），按 QWE 各自独立。\n\n## 一句话记住\n冷却一个变量：剩余时间减 delta，归零才放行，放完再填满。\n\n## 常见错误\n- 用 await 做冷却，暂停或切场景后状态乱掉。\n- 冷却只写在输入分支里，不按键就不减。\n- 冷却条用剩余秒数当比例，条永远不满。\n\n## 它在完整功能里的位置\nK01 是功能7 的基础，K02 再给它加能量消耗，ZK7 把三个槽收进一个管理器。\n"
 },
 {
  "id": "K02",
  "title": "资源消耗",
  "series": "功能7 技能系统",
  "stage": "2D",
  "category": "战斗与技能",
  "lesson_no": 2,
  "tags": [
   "能量",
   "mana",
   "回复",
   "消耗",
   "上限"
  ],
  "summary": "技能要花蓝，蓝不够放不出来，蓝每秒自动回",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n给技能加「蓝」：放一次扣 25，每秒回 12，扣不起就放不出。代码点：唯一一份蓝值，谁用都从这一份里扣。\n\n## 要建什么\n沿用 skill_demo.tscn，脚本加能量逻辑。\n\n## 完整代码\n```gdscript\nextends Node2D\n\n@export var mana_max: float = 100.0\n@export var mana_regen: float = 12.0  # 每秒回多少\n@export var mana_cost: float = 25.0\n\nvar mana: float = 100.0  # 唯一一份能量\n\nfunc _process(delta: float) -> void:\n    mana = minf(mana_max, mana + mana_regen * delta)  # 回蓝，封顶\n    if Input.is_action_just_pressed(\"skill_1\"):\n        try_cast()\n\nfunc try_cast() -> bool:\n    if mana < mana_cost:\n        print(\"蓝不够：\", snappedf(mana, 0.1), \" / \", mana_cost)\n        return false  # 别扣也别放\n    mana -= mana_cost  # 先扣\n    print(\"放技能，剩余蓝 \", snappedf(mana, 0.1))\n    return true\n```\n\n## 逐行拆解\n- 回蓝用 minf 封顶 —— 不加就会超过 100，界面显示 120/100。\n- 先判够不够 —— 扣成负数再判断，会出现「负数蓝」的诡异显示。\n- 先扣再执行 —— 顺序反了，技能放出来但没扣蓝。\n- 唯一一份 mana —— 别在 HUD 里再存一份用于显示，会不一致。\n\n## 三个动手实验\n- 把回蓝改成 0，连放四次，看第几次卡住。\n- 把 mana_cost 改成 120（大于上限），看永远放不出来。\n- 加一个「放技能返还 8 点」的被动，试试在施放后回调。\n\n## 一句话记住\n蓝只有一份：回蓝封顶、施放先判后扣、显示读同一份。\n\n## 常见错误\n- 每帧都回复又每帧都扣，数值乱跳。\n- 扣蓝用整数，小数被吃掉，回蓝永远不精确。\n- HUD 自己算一份，显示跟实际对不上。\n\n## 它在完整功能里的位置\nK02 让功能7 有资源限制，ZK7 把它和冷却一起放进 SkillManager。\n"
 },
 {
  "id": "K03",
  "title": "弹道飞行",
  "series": "功能7 技能系统",
  "stage": "2D",
  "category": "战斗与技能",
  "lesson_no": 3,
  "tags": [
   "弹道",
   "飞行物",
   "方向",
   "命中",
   "销毁"
  ],
  "summary": "按一下飞出一颗火球，撞到敌人或飞出屏幕就消失",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n生成火球，朝一个方向飞，命中扣血后消失。代码点：飞行物自己管自己的移动，生成时只告诉它方向和速度。\n\n## 要建什么\nability_ball.tscn（Area2D + Sprite2D + CollisionShape2D），脚本挂 Area2D；场景里再放一个 Enemy（Area2D，分组 enemy，有 take_damage）。\n\n## 完整代码\n```gdscript\nextends Area2D\n\n@export var speed: float = 420.0\n@export var damage: int = 12\nvar _dir: Vector2 = Vector2.RIGHT  # 默认往右\n\nfunc setup(dir: Vector2) -> void:\n    _dir = dir.normalized()  # 生成时定方向\n    rotation = _dir.angle()  # 顺手让贴图朝着飞的方向\n    body_entered.connect(_on_hit)\n    area_entered.connect(_on_area)\n\nfunc _physics_process(delta: float) -> void:\n    global_position += _dir * speed * delta  # 手写位移必须乘 delta\n    if global_position.length() > 4000.0:\n        queue_free()  # 飞太远就清掉，别留着占内存\n\nfunc _on_hit(body: Node2D) -> void:\n    if body.has_method(\"take_damage\"):\n        body.take_damage(damage, global_position)\n    queue_free()  # 命中就消失\n\nfunc _on_area(area: Area2D) -> void:\n    if area.has_method(\"take_damage\"):\n        area.take_damage(damage, global_position)\n    queue_free()\n```\n\n## 逐行拆解\n- setup(dir) —— 生成方只需要给方向，速度和伤害都在资源里，改数值不用改调用处。\n- rotation = angle —— 贴图朝向飞行方向，看着才像火球。\n- 自己移动 —— 飞行物不是角色，用 position 加就行，但必须乘 delta。\n- 超出范围自杀 —— 不然飞出地图的火球永远在场景里飘。\n\n## 三个动手实验\n- 把乘 delta 删掉，看高帧率下是不是飞得飞快。\n- 把 setup 的方向换成「朝鼠标」，做成瞄准施法。\n- 把 queue_free 换成 set_deferred，看有没有区别。\n\n## 一句话记住\n飞行物三件事：朝哪飞、飞多快、什么时候死。\n\n## 常见错误\n- 忘了 set_deferred 直接 free 在物理回调里，会报错。\n- 只连 body_entered，敌人是 Area2D 就永远打不到。\n- 不销毁，场景里越飘越多。\n\n## 它在完整功能里的位置\nK03 是功能7 的远程技能，ZK7 在施放时实例化它并调 setup。\n"
 },
 {
  "id": "K04",
  "title": "范围判定",
  "series": "功能7 技能系统",
  "stage": "2D",
  "category": "战斗与技能",
  "lesson_no": 4,
  "tags": [
   "范围技能",
   "半径",
   "遍历",
   "群体伤害"
  ],
  "summary": "放一个以自己为中心的圆形技能，半径内的敌人一起掉血",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n按 E 放一个范围冲击，半径 120 内的敌人全掉血。代码点：不用碰撞体也能做范围——遍历敌人、算距离、比半径。\n\n## 要建什么\n沿用 K03 的场景，多放两个敌人，脚本换成范围版。\n\n## 完整代码\n```gdscript\nextends Node2D\n\n@export var radius: float = 120.0\n@export var damage: int = 15\n\nfunc _process(_delta: float) -> void:\n    if Input.is_action_just_pressed(\"skill_2\"):  # 绑 E\n        blast()\n\nfunc blast() -> void:\n    var enemies := get_tree().get_nodes_in_group(\"enemy\")\n    var hit_count := 0\n    for e in enemies:\n        var dist: float = (e.global_position - global_position).length()\n        if dist <= radius:\n            e.take_damage(damage, global_position)  # 逐个结算\n            hit_count += 1\n    print(\"命中 \", hit_count, \" 个\")\n```\n\n## 逐行拆解\n- 分组遍历 —— 范围伤害最常见的写法，简单、可读、够快。\n- 距离比半径 —— 圆的判定就是长度，不用开根号以外的操作。\n- 结算放在循环里 —— 每个敌人自己处理受伤，技能不关心它们怎么死。\n- hit_count —— 给自己一个反馈，调数值时有用。\n\n## 三个动手实验\n- 把 radius 改成 40，看要贴多近才打得到。\n- 加一个「只打最近的三个」，用排序加切片试试。\n- 给技能加一个范围指示圈（Sprite2D 缩放），看手感差别。\n\n## 一句话记住\n圆形范围伤害 = 遍历目标 + 长度比半径 + 逐个结算。\n\n## 常见错误\n- 用距离平方比较却没平方半径，范围永远不对。\n- 遍历时直接 free 敌人，数组下标乱掉。\n- 范围技能忘了扣蓝和冷却，变成无限放。\n\n## 它在完整功能里的位置\nK04 是功能7 的第二个技能形态，跟 K03 的弹道一起覆盖远程和近身。\n"
 },
 {
  "id": "ZK7",
  "title": "技能组装",
  "series": "功能7 技能系统",
  "stage": "2D",
  "category": "战斗与技能",
  "lesson_no": 5,
  "tags": [
   "组装",
   "SkillManager",
   "冷却",
   "能量",
   "施放流程"
  ],
  "summary": "把冷却、能量、弹道、范围收进一个技能管理器，三个槽一键一个",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n一套能用的技能系统：三个槽、各自冷却、共用能量、能放弹道也能放范围。代码点：施放只有一条流程——查冷却、查能量、扣、执行、起冷却。\n\n## 要建什么\nskill_manager.gd 挂在 Player 下当子节点（或 autoload），弹道场景预加载。\n\n## 完整代码\n```gdscript\nextends Node\n\n@export var mana_max: float = 100.0\n@export var mana_regen: float = 12.0\n@export var ball_scene: PackedScene  # 弹道场景，检查器里拖进来\n\nvar mana: float = 100.0\nvar _cd: Array[float] = [0.0, 0.0, 0.0]  # 三个槽的剩余冷却\nvar _cost: Array[float] = [25.0, 30.0, 40.0]  # 三个槽的耗蓝\nvar _cd_max: Array[float] = [1.0, 2.0, 3.0]\n\nfunc _process(delta: float) -> void:\n    mana = minf(mana_max, mana + mana_regen * delta)  # 回蓝\n    for i in _cd.size():\n        _cd[i] = maxf(0.0, _cd[i] - delta)  # 三个冷却一起走\n\nfunc try_cast(slot: int) -> void:\n    if slot < 0 or slot >= _cd.size():\n        return\n    if _cd[slot] > 0.0:\n        return  # 冷却没好\n    if mana < _cost[slot]:\n        return  # 蓝不够\n    mana -= _cost[slot]  # 扣蓝\n    _cd[slot] = _cd_max[slot]  # 起冷却\n    _execute(slot)  # 真正放出去\n\nfunc _execute(slot: int) -> void:\n    if slot == 0:  # 槽 1：火球\n        var ball := ball_scene.instantiate()\n        get_tree().current_scene.add_child(ball)\n        ball.global_position = global_position\n        ball.setup(Vector2.RIGHT)  # 朝向自己改\n    elif slot == 1:  # 槽 2：范围\n        _blast()\n    else:  # 槽 3：先只打印，占个位\n        print(\"槽 3 还没实现\")\n\nfunc _blast() -> void:\n    for e in get_tree().get_nodes_in_group(\"enemy\"):\n        if (e.global_position - global_position).length() <= 120.0:\n            e.take_damage(15, global_position)\n```\n\n## 逐行拆解\n- 三个平行数组 —— 槽位靠下标对齐，加槽就加一项，逻辑不用改。\n- 统一施放入口 —— 冷却和能量只在这一个函数里判，界面、AI 都调它。\n- 先扣后放 —— 顺序反了会出现「放了没扣」。\n- _execute 按槽分支 —— 想加新技能，只加一个分支，其余不动。\n\n## 三个动手实验\n- 把 _cost 改成 [0,0,0]，看技能是不是随便放。\n- 把 _execute 里方向改成朝鼠标，做成瞄准施法。\n- 给槽 3 加一个治疗技能，调 PlayerController.heal()。\n\n## 一句话记住\n施放只有一条路：查冷却、查能量、扣、执行、起冷却，五步不能乱。\n\n## 常见错误\n- 冷却和能量判断散在多个函数里，总有漏的入口。\n- 先执行再扣蓝，玩家能白嫖技能。\n- 弹道场景没在检查器里拖进去，一放就崩。\n\n## 它在完整功能里的位置\n这就是原功能7 的 SkillManager，功能1 的键位设置、功能7 的 HUD、功能6 的敌人全挂在它周围。\n"
 },
 {
  "id": "C01",
  "title": "金币单一来源",
  "series": "功能8 经济系统",
  "stage": "2D",
  "category": "经济与商店",
  "lesson_no": 1,
  "tags": [
   "金币",
   "单例",
   "add_gold",
   "spend_gold",
   "信号"
  ],
  "summary": "全局只有一份金币，加钱扣钱都走一个单例，界面听信号刷新",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n金币只有一个数字，谁想加钱扣钱都调同一个单例。代码点：钱要是存两份，早晚对不上。\n\n## 要建什么\neconomy_manager.gd 注册成 autoload，加一个 UI 显示金币。\n\n## 完整代码\n```gdscript\nextends Node\n\nsignal gold_changed(amount: int)  # 金币变了就广播\n\nvar gold: int = 0  # 唯一一份金币\n\nfunc add_gold(amount: int) -> void:\n    if amount <= 0:\n        return\n    gold += amount\n    gold_changed.emit(gold)\n\nfunc spend_gold(amount: int) -> bool:\n    if amount <= 0:\n        return true  # 花 0 块算成功\n    if gold < amount:\n        return false  # 钱不够，一分不扣\n    gold -= amount\n    gold_changed.emit(gold)\n    return true\n\nfunc can_afford(amount: int) -> bool:\n    return gold >= amount\n```\n\n## 逐行拆解\n- 一个 gold 变量 —— 玩家、商店、任务奖励全读这一个。\n- 扣钱先判够不够 —— 不判就会出现负数金币。\n- 失败一分不扣 —— 部分扣钱是最难查的 bug。\n- 发信号而不是让界面去查 —— 界面订阅一次就永远同步。\n\n## 三个动手实验\n- 加 100 再扣 150，看返回值和金币。\n- 在 UI 里 print gold_changed 的参数，看每次变都触发。\n- 把 gold 改成 @export，在检查器里手动改，看会不会绕开信号。\n\n## 一句话记住\n钱只有一份：加走 add，扣走 spend，扣不起就一分不动。\n\n## 常见错误\n- 商店自己存一份金币显示，跟实际不一致。\n- 扣钱不判够不够，出现负数。\n- 直接改 gold 变量，跳过了信号，界面不刷新。\n\n## 它在完整功能里的位置\nC01 是功能8 的地基，C02 买卖、C03 补货、任务奖励全建在它上面。\n"
 },
 {
  "id": "C02",
  "title": "买卖结算",
  "series": "功能8 经济系统",
  "stage": "2D",
  "category": "经济与商店",
  "lesson_no": 2,
  "tags": [
   "买",
   "卖",
   "价格",
   "结算",
   "背包"
  ],
  "summary": "买一件扣钱加物品，卖一件加钱扣物品，价格各算各的",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n实现买和卖两个函数，钱和物品必须同时动。代码点：一笔交易要么两边都成，要么都不动。\n\n## 要建什么\n沿用 economy_manager，加一个假的背包字典试；商品价格先写死。\n\n## 完整代码\n```gdscript\nextends Node\n\nvar bag: Dictionary = {\"stone\": 3}  # 临时背包，实战换成 InventoryManager\n\nfunc buy(item_id: String, price: int) -> bool:\n    if not EconomyManager.spend_gold(price):\n        return false  # 钱不够，什么都不做\n    bag[item_id] = int(bag.get(item_id, 0)) + 1  # 加物品\n    print(\"买到 \", item_id, \"，花了 \", price)\n    return true\n\nfunc sell(item_id: String, price: int) -> bool:\n    if int(bag.get(item_id, 0)) <= 0:\n        return false  # 没有这东西，卖不了\n    bag[item_id] = int(bag[item_id]) - 1\n    if int(bag[item_id]) <= 0:\n        bag.erase(item_id)  # 卖光了就删键\n    EconomyManager.add_gold(price)  # 加钱\n    print(\"卖掉 \", item_id, \"，得到 \", price)\n    return true\n\nfunc sell_price_of(buy_price: int) -> int:\n    return int(buy_price * 0.6)  # 回收价六折，经济系统的常见设定\n```\n\n## 逐行拆解\n- 先扣钱再给物品 —— 顺序反了会出现「钱不够但物品到手」。\n- 卖之前判有没有 —— 没有还扣物品，背包里会出现负数量。\n- 卖光删键 —— 留一个 0 的键，界面会显示一个空物品。\n- 回收价打折 —— 玩家不能靠买卖刷钱，这是经济系统的底线。\n\n## 三个动手实验\n- 把先扣钱改成先加物品，钱不够时看物品有没有多。\n- 把回收价改成 1.0，试试无限刷钱。\n- 加一个「一次买 5 件」，看钱和物品是不是同步。\n\n## 一句话记住\n交易是原子的：钱和物品必须一起成功，或者一起不动。\n\n## 常见错误\n- 先给物品后扣钱，钱不够也能白拿。\n- 卖出不判数量，背包出现 -1。\n- 买卖同价，玩家来回点就发财。\n\n## 它在完整功能里的位置\nC02 是功能8 的核心结算，C03 管库存、C04 管界面。\n"
 },
 {
  "id": "C03",
  "title": "库存补货",
  "series": "功能8 经济系统",
  "stage": "2D",
  "category": "经济与商店",
  "lesson_no": 3,
  "tags": [
   "库存",
   "补货",
   "定时",
   "上限"
  ],
  "summary": "商店每件货有库存，卖完显示售罄，过一会儿自动补回来",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n每件商品有库存和上限，卖光就售罄，定时补货补到上限为止。代码点：库存用字典记，补货用倒计时。\n\n## 要建什么\n沿用 C02 的脚本，加库存字典和补货计时。\n\n## 完整代码\n```gdscript\nextends Node\n\nvar stock: Dictionary = {\"potion\": 3, \"stone\": 10}  # 当前库存\nvar stock_max: Dictionary = {\"potion\": 5, \"stone\": 20}  # 上限\n@export var restock_interval: float = 20.0  # 每 20 秒补一次\nvar _timer: float = 0.0\n\nfunc _process(delta: float) -> void:\n    _timer += delta\n    if _timer >= restock_interval:\n        _timer = 0.0\n        restock()\n\nfunc restock() -> void:\n    for id in stock_max:\n        var now: int = int(stock.get(id, 0))\n        var cap: int = int(stock_max[id])\n        if now < cap:\n            stock[id] = mini(now + 1, cap)  # 一次补一个，慢慢回\n    print(\"补货完成：\", stock)\n\nfunc take_one(id: String) -> bool:\n    if int(stock.get(id, 0)) <= 0:\n        return false  # 售罄\n    stock[id] = int(stock[id]) - 1\n    return true\n```\n\n## 逐行拆解\n- stock 和 stock_max 分开 —— 一个会变，一个不变，别混在一个字典里。\n- _timer 累加 —— 比 Timer 节点轻，也更好暂停。\n- 一次补一个 —— 补太快等于没限制，商店就没了稀缺感。\n- take_one 返回失败 —— 界面据此显示「售罄」。\n\n## 三个动手实验\n- 把 restock_interval 改成 2 秒，看补货速度。\n- 把补货改成一次性补满，比较两种手感。\n- 给某件商品设 stock_max 为 0，看是不是永远售罄。\n\n## 一句话记住\n库存两本账：当前和上限，补货一次一格，卖光就拒绝。\n\n## 常见错误\n- 补货不封顶，库存越补越多。\n- 卖的时候不扣库存，无限卖。\n- 补货逻辑写在界面里，关了商店就不补了。\n\n## 它在完整功能里的位置\nC03 让功能8 的商店有节奏，C04 把库存和价格显示到界面。\n"
 },
 {
  "id": "C04",
  "title": "列表生成",
  "series": "功能8 经济系统",
  "stage": "2D",
  "category": "经济与商店",
  "lesson_no": 4,
  "tags": [
   "UI",
   "列表",
   "商店",
   "按钮",
   "刷新"
  ],
  "summary": "打开商店，货架按数据自动生成，价格和库存实时显示",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n商店面板列出所有商品：名字、价格、库存，点一下就买。代码点：界面由数据生成，别在场景里手动摆十行。\n\n## 要建什么\nshop_ui.tscn：CanvasLayer → PanelContainer → VBoxContainer 改名 List。脚本挂 CanvasLayer。\n\n## 完整代码\n```gdscript\nextends CanvasLayer\n\n@onready var list: VBoxContainer = $Panel/List\n\nvar goods: Array = [  # 真实项目里从资源读\n    {\"id\": \"potion\", \"price\": 20},\n    {\"id\": \"stone\", \"price\": 5},\n]\n\nfunc open() -> void:\n    visible = true\n    get_tree().paused = true  # 开店时全场停\n    _refresh()\n\nfunc close() -> void:\n    visible = false\n    get_tree().paused = false\n\nfunc _refresh() -> void:\n    for child in list.get_children():\n        child.queue_free()  # 商品少，重建没关系\n    for g in goods:\n        var row := HBoxContainer.new()\n        var name_label := Label.new()\n        name_label.text = \"%s  %d币  库存%d\" % [g[\"id\"], g[\"price\"], int(Shop.stock.get(g[\"id\"], 0))]\n        row.add_child(name_label)\n        var buy_btn := Button.new()\n        buy_btn.text = \"买\"\n        buy_btn.pressed.connect(_on_buy.bind(g[\"id\"], g[\"price\"]))\n        row.add_child(buy_btn)\n        list.add_child(row)\n\nfunc _on_buy(id: String, price: int) -> void:\n    if not Shop.take_one(id):\n        print(\"售罄\")\n        return\n    if not Shop.buy(id, price):  # 钱不够会自动退回\n        Shop.stock[id] = int(Shop.stock[id]) + 1\n        print(\"钱不够\")\n        return\n    _refresh()\n```\n\n## 逐行拆解\n- 数据驱动生成 —— 加一件商品只加一行数据，界面自动多一行。\n- bind 带参数 —— 按钮不知道自己是第几行，但知道买什么、多少钱。\n- 先扣库存再付款 —— 付款失败要把库存加回去，这笔账容易漏。\n- 打开就暂停 —— 商店面板跟暂停菜单一个规矩。\n\n## 三个动手实验\n- 加第三件商品，看界面自动多一行。\n- 把库存回滚那行删掉，钱不够时看库存是不是白少一个。\n- 把重建换成按行更新，看有没有闪烁差别。\n\n## 一句话记住\n商店界面 = 遍历商品数据 + 每行一个按钮，点按钮带 id 和价格。\n\n## 常见错误\n- 界面写死商品，加货要改场景。\n- 买失败库存没退，白扣。\n- 关闭商店忘了取消暂停，游戏卡住。\n\n## 它在完整功能里的位置\nC04 是功能8 的脸面，ZC8 把金币、结算、库存、界面收成一个完整商店。\n"
 },
 {
  "id": "ZC8",
  "title": "商店组装",
  "series": "功能8 经济系统",
  "stage": "2D",
  "category": "经济与商店",
  "lesson_no": 5,
  "tags": [
   "组装",
   "商店单例",
   "金币",
   "库存",
   "回收"
  ],
  "summary": "把金币、买卖、库存、界面拼成一家能开的店，支持买和卖两种模式",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n一家完整的店：卖东西给玩家，也回收玩家的东西。代码点：买和卖只是方向不同的同一笔结算。\n\n## 要建什么\nshop.gd 挂在商店节点上（或注册单例），shop_ui.tscn 复用 C04，背包换回 InventoryManager。\n\n## 完整代码\n```gdscript\nextends Node  # 商店逻辑，挂 Shop 节点\n\nsignal stock_changed(id: String, count: int)\nsignal deal_done(kind: String, id: String, price: int)  # kind: buy / sell\n\nvar stock: Dictionary = {\"potion\": 3, \"stone\": 10}\nvar price: Dictionary = {\"potion\": 20, \"stone\": 5}\n\nfunc buy(id: String, count: int = 1) -> bool:\n    var total: int = int(price.get(id, 0)) * count\n    if int(stock.get(id, 0)) < count:\n        return false  # 库存不够\n    if not EconomyManager.spend_gold(total):\n        return false  # 钱不够，钱和库存都没动\n    stock[id] = int(stock[id]) - count\n    InventoryManager.add_item(id, id, \"\", count)  # 进背包\n    stock_changed.emit(id, int(stock[id]))\n    deal_done.emit(\"buy\", id, total)\n    return true\n\nfunc sell(id: String, count: int = 1) -> bool:\n    if InventoryManager.get_item_count(id) < count:\n        return false  # 玩家没有\n    if not InventoryManager.remove_item(id, count):\n        return false\n    var total: int = int(int(price.get(id, 0)) * 0.6) * count  # 六折回收\n    EconomyManager.add_gold(total)\n    stock[id] = int(stock.get(id, 0)) + count  # 回收到货架\n    stock_changed.emit(id, int(stock[id]))\n    deal_done.emit(\"sell\", id, total)\n    return true\n\nfunc restock_all() -> void:\n    for id in stock:\n        stock[id] = int(stock[id]) + 1  # 简单补货，接 C03 的计时代替\n        stock_changed.emit(id, int(stock[id]))\n```\n\n## 逐行拆解\n- 买和卖对称 —— 都是「先校验两边、再同时改两边、最后发信号」。\n- 校验全部前置 —— 任何一步条件不满足，前面已经改的都要能退回。\n- 六折回收写在商店 —— 定价策略属于经济系统，不属于物品。\n- 两个信号 —— 界面只关心库存和成交，不用知道内部怎么算的。\n\n## 三个动手实验\n- 把买的库存判断删掉，看能不能买空。\n- 把回收价改成和售价一样，试试刷钱漏洞。\n- 加一个「批量买 5 个」按钮，看总价和库存是否同步。\n\n## 一句话记住\n买和卖是一面镜子：校验两边、同改两边、各发一个信号。\n\n## 常见错误\n- 买的时候只扣钱不加物品，玩家白花钱。\n- 卖的时候不回收库存，货架永远空着。\n- 校验写在修改之后，回滚逻辑一漏就出经济漏洞。\n\n## 它在完整功能里的位置\n这就是原功能8 的 Shop，功能3 的背包、C01 的金币、C03 的补货全在它身后。\n"
 },
 {
  "id": "D01",
  "title": "对话数据",
  "series": "功能9 NPC对话",
  "stage": "2D",
  "category": "剧情与NPC",
  "lesson_no": 1,
  "tags": [
   "Resource",
   "对话",
   "台词数组",
   "下一段"
  ],
  "summary": "一段对话存成资源：谁说的、说几句、说完接哪段",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n把一段 NPC 对话写进资源，脚本读出来按顺序打印。代码点：台词是数组，跳转是编号，加剧情不改代码。\n\n## 要建什么\ndialogue_data.gd（继承 Resource，class_name DialogueData），新建 greet.tres，填三句台词。\n\n## 完整代码\n```gdscript\nextends Resource\nclass_name DialogueData\n\n@export var dialogue_id: String = \"\"  # 这段对话的编号\n@export var npc_name: String = \"村民\"\n@export var lines: Array[String] = []  # 一句一条，按顺序念\n@export var next_id: String = \"\"  # 说完接哪段，空就是结束\n\nfunc line_count() -> int:\n    return lines.size()\n```\n\n```gdscript\nextends Node  # 演示读对话\n\nfunc _ready() -> void:\n    var d: DialogueData = load(\"res://data/dialogues/greet.tres\")\n    print(\"【\", d.npc_name, \"】\")\n    for line in d.lines:  # 遍历台词\n        print(\"  \", line)\n    if d.next_id != \"\":\n        print(\"接着说：\", d.next_id)\n```\n\n## 逐行拆解\n- Array[String] —— 定长字符串数组，检查器里能一行行加，不会混进别的类型。\n- next_id —— 用编号串下一段，对话就能连成链，不用把整段写在一个资源里。\n- npc_name 放资源里 —— 显示名字时省事，换 NPC 只换资源。\n- load 一次 —— 真实项目开局统一加载进字典，别每次用时都 load。\n\n## 三个动手实验\n- 给 next_id 填另一段对话的编号，手动跟一遍链路。\n- 把 lines 改成 Array（不限定类型），塞一个数字进去，看读的时候会不会炸。\n- 建三段对话串成链，写个循环自动念完。\n\n## 一句话记住\n一段对话 = 编号 + 名字 + 台词数组 + 下一段编号，四样就够。\n\n## 常见错误\n- 把台词写死在脚本里，改一句话要动代码。\n- next_id 拼错，对话说完就断了。\n- 台词数组里混进非字符串，显示时崩。\n\n## 它在完整功能里的位置\nD01 定下功能9 的数据格式，D02 负责把台词一个字一个字显示。\n"
 },
 {
  "id": "D02",
  "title": "打字机",
  "series": "功能9 NPC对话",
  "stage": "2D",
  "category": "剧情与NPC",
  "lesson_no": 2,
  "tags": [
   "UI",
   "RichTextLabel",
   "visible_characters",
   "逐字"
  ],
  "summary": "台词一个字一个字往外蹦，按一下键全部显示",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\nRichTextLabel 里的字慢慢出现，按键立刻显示完。代码点：visible_characters 控制显示到第几个字。\n\n## 要建什么\n场景 dialogue_ui.tscn，CanvasLayer → PanelContainer → RichTextLabel 改名 Body。脚本挂 RichTextLabel 或 CanvasLayer 都行。\n\n## 完整代码\n```gdscript\nextends RichTextLabel\n\n@export var chars_per_sec: float = 30.0  # 每秒出几个字\n\nvar _full: String = \"\"\nvar _shown: float = 0.0\n\nfunc show_text(t: String) -> void:\n    _full = t\n    _shown = 0.0\n    text = t  # 先把整段塞进去\n    visible_characters = 0  # 但只显示 0 个\n\nfunc _process(delta: float) -> void:\n    if _shown < float(_full.length()):\n        _shown = minf(float(_full.length()), _shown + chars_per_sec * delta)\n        visible_characters = int(_shown)\n\nfunc is_typing() -> bool:\n    return _shown < float(_full.length())\n\nfunc finish_now() -> void:\n    _shown = float(_full.length())\n    visible_characters = -1  # -1 表示全部显示\n```\n\n## 逐行拆解\n- 先塞全文再遮住 —— text 是内容，visible_characters 是「露几个」，两者分开。\n- _shown 用浮点累加 —— 每秒 30 字，帧率再低也不会漏字。\n- visible_characters = -1 —— 恢复成「不裁剪」，比设成全文长度更稳。\n- 按键先 finish_now —— 玩家的第一下点击应该是「立刻显示完」，第二下才是下一句。\n\n## 三个动手实验\n- 把 chars_per_sec 改成 5 和 120，感受节奏。\n- 把 visible_characters = -1 改成 _full.length()，看有没有区别。\n- 在打字途中按空格，看是不是先补全再翻页。\n\n## 一句话记住\n打字机 = 全文塞进去，visible_characters 从 0 数到全长。\n\n## 常见错误\n- 每帧重设 text，标签一直重建，字闪烁。\n- 用文字拼接（text += 一个字）实现，长对话会越来越慢。\n- 打字没打完就翻页，玩家看不到半句。\n\n## 它在完整功能里的位置\nD02 是功能9 的脸面，D03 在它下面接选项。\n"
 },
 {
  "id": "D03",
  "title": "选项与条件",
  "series": "功能9 NPC对话",
  "stage": "2D",
  "category": "剧情与NPC",
  "lesson_no": 3,
  "tags": [
   "选项",
   "条件",
   "置灰",
   "按钮"
  ],
  "summary": "台词说完摆出选项，条件不满足的按钮置灰并说明原因",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n对话结束给玩家两三个选项，缺物品的那个按钮点不动，并写清为什么。代码点：条件判定在数据层，界面只负责禁用。\n\n## 要建什么\n沿用 dialogue_ui.tscn，加一个 VBoxContainer 改名 Choices 放按钮。\n\n## 完整代码\n```gdscript\nextends VBoxContainer\n\nvar choices: Array = [\n    {\"text\": \"接受任务\", \"need_item\": \"\", \"effect\": \"accept\"},\n    {\"text\": \"我给你一块石头\", \"need_item\": \"stone\", \"effect\": \"give_stone\"},\n    {\"text\": \"先算了\", \"need_item\": \"\", \"effect\": \"bye\"},\n]\n\nfunc build() -> void:\n    for child in get_children():\n        child.queue_free()\n    for c in choices:\n        var btn := Button.new()\n        var ok := _can_use(c)  # 先算能不能用\n        btn.text = c[\"text\"] if ok else c[\"text\"] + \"（缺少：\" + c[\"need_item\"] + \"）\"\n        btn.disabled = not ok  # 不满足就置灰\n        btn.pressed.connect(_on_pick.bind(c[\"effect\"]))\n        add_child(btn)\n\nfunc _can_use(c: Dictionary) -> bool:\n    var need: String = c[\"need_item\"]\n    if need == \"\":\n        return true  # 没条件\n    return InventoryManager.get_item_count(need) > 0  # 背包里有才行\n\nfunc _on_pick(effect: String) -> void:\n    print(\"选了：\", effect)  # 结算放到 D04\n```\n\n## 逐行拆解\n- 条件写在 _can_use —— 界面不判断背包细节，只问「能不能用」。\n- 置灰 + 文字说明 —— 只置灰不说原因，玩家会以为卡了。\n- bind(effect) —— 按钮只需要知道自己干什么，不需要知道整条数据。\n- 每次重建 —— 选项一般两三条，重建比复用简单。\n\n## 三个动手实验\n- 背包里没有石头，看第二个按钮是不是灰的。\n- 把条件改成「金币 ≥ 50」，换一个判定试试。\n- 加一条「好感度 ≥ 3 才出现」的选项，存起来的选项直接不生成。\n\n## 一句话记住\n选项 = 数据里带条件，界面只负责禁用和说明，判定只写一处。\n\n## 常见错误\n- 按钮判了条件，结算时不判，玩家绕过去。\n- 只置灰不解释，玩家反复点。\n- 条件写在界面脚本里，换个界面逻辑重复。\n\n## 它在完整功能里的位置\nD03 是功能9 的分支入口，D04 负责把选中的效果真正结算。\n"
 },
 {
  "id": "D04",
  "title": "效果结算",
  "series": "功能9 NPC对话",
  "stage": "2D",
  "category": "剧情与NPC",
  "lesson_no": 4,
  "tags": [
   "结算",
   "接任务",
   "给物品",
   "加钱",
   "match"
  ],
  "summary": "选完选项统一在一个函数里结算：接任务、给钱、给物品、加好感",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n点一个选项，真正产生后果：接任务、扣物品、加好感。代码点：所有效果走一个 match，别散在界面里。\n\n## 要建什么\n沿用 D03，加一个 apply(effect) 函数，暂时用 print 加真实调用。\n\n## 完整代码\n```gdscript\nextends Node\n\nvar affinity: Dictionary = {\"elder\": 0}  # 好感度\n\nfunc apply(effect: String, npc_id: String = \"elder\") -> void:\n    match effect:  # 一个效果一个分支\n        \"accept\":\n            QuestManager.accept(\"q_wolf\")\n            print(\"接到任务\")\n        \"give_stone\":\n            if InventoryManager.remove_item(\"stone\", 1):\n                affinity[npc_id] = int(affinity.get(npc_id, 0)) + 1\n                EconomyManager.add_gold(20)\n                print(\"长老收下石头，好感 \", affinity[npc_id])\n        \"bye\":\n            print(\"对话结束\")\n        _:\n            push_warning(\"未知效果：\" + effect)  # 忘了加分支能被发现\n```\n\n## 逐行拆解\n- match 一个入口 —— 所有后果集中，改奖励只改一处。\n- 先判再扣 —— remove_item 返回 false 时不加好感，避免刷好感。\n- 默认分支 —— 拼错效果名会立刻警告，不会静默什么都不发生。\n- 好感度加一 —— 用字典按 NPC 编号记，不同 NPC 分开。\n\n## 三个动手实验\n- 把 remove_item 的返回值判断删掉，没有石头也能加好感。\n- 加一个 \"heal\" 效果，给玩家回血。\n- 把默认分支的警告删掉，故意拼错一个效果名，看能不能发现。\n\n## 一句话记住\n效果结算只写一处：一个 match，一个默认警告，条件先判后改。\n\n## 常见错误\n- 每个选项自己写一段结算，逻辑重复还容易漏。\n- 不判返回值的扣物品，玩家能刷奖励。\n- 好感度存在 NPC 节点上，切场景就丢。\n\n## 它在完整功能里的位置\nD04 是功能9 的手脚，ZD9 把数据、打字机、选项、结算串成完整对话系统。\n"
 },
 {
  "id": "ZD9",
  "title": "对话组装",
  "series": "功能9 NPC对话",
  "stage": "2D",
  "category": "剧情与NPC",
  "lesson_no": 5,
  "tags": [
   "组装",
   "DialogueManager",
   "指针",
   "信号",
   "存档"
  ],
  "summary": "把对话资源、打字机、选项、结算拼成一套能用的对话系统，并接存档",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n走到 NPC 前按 F，对话框弹出、逐字显示、出选项、结算、结束。代码点：对话只有一个「念到第几句」的指针在往前走。\n\n## 要建什么\ndialogue_manager.gd（autoload）、dialogue_ui.tscn（D02+D03 合体）、NPC 用 Area2D + interact 输入。\n\n## 完整代码\n```gdscript\nextends Node  # 对话总控，autoload\n\nsignal started(npc_name: String)\nsignal line_shown(speaker: String, text: String)\nsignal choices_ready(options: Array)\nsignal finished(dialogue_id: String)\n\nvar dialogues: Dictionary = {}  # 编号 -> DialogueData\nvar current: DialogueData = null\nvar line_index: int = -1  # 唯一进度指针\n\nfunc _ready() -> void:\n    for file in DirAccess.get_files_at(\"res://data/dialogues/\"):\n        if not file.ends_with(\".tres\") and not file.ends_with(\".res\"):\n            continue\n        var res = load(\"res://data/dialogues/\" + file)\n        if res is DialogueData:\n            dialogues[res.dialogue_id] = res  # 开局全加载\n\nfunc start(id: String) -> void:\n    if not dialogues.has(id):\n        return\n    current = dialogues[id]\n    line_index = -1\n    started.emit(current.npc_name)\n    advance()\n\nfunc advance() -> void:\n    if current == null:\n        return\n    line_index += 1\n    if line_index < current.lines.size():\n        line_shown.emit(current.npc_name, current.lines[line_index])\n        return\n    if current.next_id != \"\" and dialogues.has(current.next_id):\n        current = dialogues[current.next_id]\n        line_index = -1\n        advance()\n        return\n    finished.emit(current.dialogue_id)\n    current = null\n```\n\n## 逐行拆解\n- 一个指针 —— line_index 是唯一的进度，所有「下一条」都是它加一。\n- 递归接下一段 —— next_id 存在就换资源继续，不用界面介入。\n- 三句信号 —— 开场、出字、结束，界面按信号画，不反查数据。\n- 结束置空 —— 免得下次 start 被判「已经在聊」。\n\n## 三个动手实验\n- 把 line_index 的重置删掉，看第二段对话从第几句开始。\n- 在 finished 里加 print，确认每次对话都收尾。\n- 给 dialogue 加 choices 字段，接上 D03 的选项。\n\n## 一句话记住\n对话就是一条指针往前挪：念台词、念完接下一段、都没了就结束。\n\n## 常见错误\n- 指针归零写在错误位置，一句话重复显示。\n- 界面自己记进度，跟总管对不上。\n- 结束不置空，按 F 再也打不开对话。\n\n## 它在完整功能里的位置\n这就是原功能9 的 DialogueManager，功能5 的任务、功能8 的金币、功能3 的背包都在结算里被调用。\n"
 },
 {
  "id": "G01",
  "title": "装备数据",
  "series": "功能10 装备",
  "stage": "2D",
  "category": "物品与背包",
  "lesson_no": 1,
  "tags": [
   "Resource",
   "装备",
   "部位",
   "加成"
  ],
  "summary": "一件装备用一份资源描述：装哪个部位、加多少攻防血",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n建装备模板和两件装备，脚本读出来打印。代码点：部位用枚举，加成用数字，数据决定平衡。\n\n## 要建什么\nequip_data.gd（Resource，class_name EquipData），新建 iron_sword.tres、leather_armor.tres。\n\n## 完整代码\n```gdscript\nextends Resource\nclass_name EquipData\n\n@export var equip_id: String = \"\"\n@export var display_name: String = \"无名装备\"\n@export var icon_path: String = \"\"\n@export_enum(\"weapon\", \"armor\", \"ring\") var slot: String = \"weapon\"\n@export var attack: int = 0\n@export var defense: int = 0\n@export var max_health: int = 0\n@export var max_durability: int = 100\n\nfunc short_text() -> String:\n    return \"%s  攻+%d 防+%d 生命+%d\" % [display_name, attack, defense, max_health]\n```\n\n## 逐行拆解\n- slot 用枚举 —— 只有三个部位，写错名字编译器会挡。\n- 加成全是整数 —— 显示和结算都简单，浮点加成会带来显示误差。\n- max_durability —— 耐久上限放数据里，不同品质的装备不一样。\n- short_text —— 拼显示文本的逻辑放资源里，界面复用。\n\n## 三个动手实验\n- 建一件 ring，攻防各加 2，看数值平衡感受。\n- 把 max_durability 改成 30，试试磨损速度。\n- 给同一部位建两件装备，先不写代码，只想怎么选。\n\n## 一句话记住\n装备就是一份数据：部位、三种加成、耐久上限，全在里面。\n\n## 常见错误\n- 部位用字符串随手写，拼错就装不上。\n- 加成写成浮点，界面显示 12.000001。\n- 装备数据散在场景节点上，做掉落表时拿不到。\n\n## 它在完整功能里的位置\nG01 定下功能10 的数据，G02 管穿脱、G03 算属性、G04 磨耐久、G05 做强化。\n"
 },
 {
  "id": "G02",
  "title": "穿脱与背包",
  "series": "功能10 装备",
  "stage": "2D",
  "category": "物品与背包",
  "lesson_no": 2,
  "tags": [
   "穿脱",
   "背包",
   "换装",
   "回包"
  ],
  "summary": "穿上从背包扣一件，脱下放回背包，换装时旧的自动回包",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n点一件装备穿上，再点一下脱下，背包数量跟着变。代码点：装备和背包是两本账，穿脱必须两边一起动。\n\n## 要建什么\nequipment_manager.gd 注册成 autoload，背包先用 InventoryManager 的简化版（字典）。\n\n## 完整代码\n```gdscript\nextends Node\n\nvar equipped: Dictionary = {\"weapon\": \"\", \"armor\": \"\", \"ring\": \"\"}  # 部位 -> 装备编号\n\nfunc equip(item_id: String, data: EquipData) -> bool:\n    if InventoryManager.get_item_count(item_id) <= 0:\n        return false  # 背包里没有\n    var old: String = equipped[data.slot]\n    if old != \"\":\n        InventoryManager.add_item(old, old, \"\", 1)  # 旧的先回包\n    InventoryManager.remove_item(item_id, 1)  # 新的从包扣\n    equipped[data.slot] = item_id\n    print(\"穿上 \", data.display_name)\n    return true\n\nfunc unequip(slot: String) -> bool:\n    var id: String = equipped[slot]\n    if id == \"\":\n        return false  # 本来空着\n    InventoryManager.add_item(id, id, \"\", 1)  # 回包\n    equipped[slot] = \"\"\n    return true\n```\n\n## 逐行拆解\n- 两本账 —— 背包记「有几件」，equipped 记「穿的是哪件」，职责不重叠。\n- 先回包再扣包 —— 顺序反了不会出错，但先回包更符合直觉，也避免临时数量为 0。\n- 空字符串表示没穿 —— 比 null 好存，也方便直接进存档。\n- 只存编号 —— 穿上时只记编号，属性每次现查，改数据立刻生效。\n\n## 三个动手实验\n- 穿一件再穿同部位的另一件，看背包里是不是有旧的。\n- 把「旧的回包」删掉，看会不会凭空多一件。\n- 脱下来再穿，连续五次，看背包数量稳不稳。\n\n## 一句话记住\n穿 = 旧的回包 + 新的扣包；脱 = 回包 + 部位清空。\n\n## 常见错误\n- 穿了不扣背包，装备凭空变多。\n- 换装把旧的直接丢掉，玩家丢装备。\n- equipped 里存整个资源对象，存档时没法序列化。\n\n## 它在完整功能里的位置\nG02 是功能10 的手，G03 负责把这些编号变成真实属性。\n"
 },
 {
  "id": "G03",
  "title": "属性总账",
  "series": "功能10 装备",
  "stage": "2D",
  "category": "物品与背包",
  "lesson_no": 3,
  "tags": [
   "属性",
   "求和",
   "遍历",
   "缓存"
  ],
  "summary": "角色身上不放总攻击力，要的时候遍历三个部位算出来",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n调用 get_total(\"attack\") 得到三件装备的攻击总和，用到战斗里。代码点：属性现算，不存身上，穿脱损坏都不用同步。\n\n## 要建什么\n沿用 equipment_manager，加 get_total，并在攻击时调用。\n\n## 完整代码\n```gdscript\nextends Node\n\nvar equips: Dictionary = {}  # 编号 -> EquipData，开局加载\n\nfunc get_total(stat_name: String) -> int:\n    var total := 0\n    for slot in equipped:  # 遍历三个部位\n        var id: String = equipped[slot]\n        if id == \"\" or not equips.has(id):\n            continue  # 空部位跳过\n        var data: EquipData = equips[id]\n        if stat_name == \"attack\":\n            total += data.attack\n        elif stat_name == \"defense\":\n            total += data.defense\n        elif stat_name == \"max_health\":\n            total += data.max_health\n    return total\n\nfunc attack_power(base: int) -> int:\n    return base + get_total(\"attack\")  # 基础值加装备\n```\n\n## 逐行拆解\n- 现算不存 —— 角色身上没有「总攻击力」变量，就不存在忘记更新的问题。\n- 遍历部位 —— 只有三个，开销可以忽略。\n- 空部位跳过 —— 没穿装备时 id 是空串，判一下就跳过。\n- attack_power 包一层 —— 战斗代码只需要调它，不用知道装备细节。\n\n## 三个动手实验\n- 穿两件装备，算攻击总和，再脱一件看变化。\n- 把 get_total 改成每帧调用一次并 print，看性能有没有影响（一般没有）。\n- 加一个「暴击率」属性，改成浮点求和，看怎么处理。\n\n## 一句话记住\n属性是算出来的，不是存起来的：需要就遍历，改完自然对。\n\n## 常见错误\n- 穿脱时手动加减属性，漏一次就永久错。\n- 把总属性存进存档，读档后又叠加一遍。\n- 遍历时用 equipped.values() 却忘了空部位。\n\n## 它在完整功能里的位置\nG03 把装备变成战斗力，功能2 的攻击和受伤都调它。\n"
 },
 {
  "id": "G04",
  "title": "耐久",
  "series": "功能10 装备",
  "stage": "2D",
  "category": "物品与背包",
  "lesson_no": 4,
  "tags": [
   "耐久",
   "磨损",
   "损坏",
   "修理"
  ],
  "summary": "打一下磨武器、挨打一下磨护甲，磨到 0 属性失效，花金币能修",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n让装备有损耗：用一次掉一点，掉光就失效，花钱能修满。代码点：耐久是「当前值」，0 就是失效，判在求和处。\n\n## 要建什么\n沿用 equipment_manager，加耐久字典和 wear / repair。\n\n## 完整代码\n```gdscript\nextends Node\n\nvar durability: Dictionary = {\"weapon\": 80, \"armor\": 60, \"ring\": 40}  # 当前耐久\n\nfunc wear(slot: String, amount: int = 1) -> void:\n    if equipped.get(slot, \"\") == \"\":\n        return  # 没穿就不磨\n    var now: int = int(durability.get(slot, 0))\n    if now <= 0:\n        return  # 已经坏了，别继续减\n    durability[slot] = maxi(0, now - amount)\n    if int(durability[slot]) == 0:\n        print(equipped[slot], \" 坏了，属性失效\")\n\nfunc is_broken(slot: String) -> bool:\n    return int(durability.get(slot, 0)) <= 0\n\nfunc repair_cost(slot: String) -> int:\n    var data: EquipData = equips.get(equipped.get(slot, \"\"), null)\n    if data == null:\n        return 0\n    return (int(data.max_durability) - int(durability.get(slot, 0))) * 2  # 一点两块钱\n\nfunc repair(slot: String) -> bool:\n    var cost := repair_cost(slot)\n    if cost <= 0:\n        return false  # 满耐久\n    if not EconomyManager.spend_gold(cost):\n        return false  # 钱不够\n    durability[slot] = int(equips[equipped[slot]].max_durability)\n    return true\n```\n\n## 逐行拆解\n- 耐久单独一本字典 —— 装备数据是不可变的，耐久是可变的，别混在一起。\n- 0 就失效 —— 判断放在 get_total 里最省事：坏了的部位直接跳过。\n- 磨损先判空 —— 没穿装备时不该消耗耐久。\n- 修理按缺口计价 —— 磨得越少越便宜，玩家能接受。\n\n## 三个动手实验\n- 把武器磨到 0，看攻击总和是不是掉了。\n- 把 repair 里的扣钱删掉，试着无限修。\n- 把磨损改成一次掉 5 点，看多久要修一次。\n\n## 一句话记住\n耐久是一本会变的值：用一次减一，到 0 失效，修满按缺口收费。\n\n## 常见错误\n- 把耐久写进装备资源，改一次影响所有同名装备。\n- 坏了不判，属性照样生效，耐久形同虚设。\n- 修理不判金币，玩家负数也能修。\n\n## 它在完整功能里的位置\nG04 让功能10 有生命周期，G05 的强化是另一根向上的轴。\n"
 },
 {
  "id": "G05",
  "title": "强化",
  "series": "功能10 装备",
  "stage": "2D",
  "category": "物品与背包",
  "lesson_no": 5,
  "tags": [
   "强化",
   "等级",
   "材料",
   "金币",
   "上限"
  ],
  "summary": "花材料和金币把装备强化到 +5，每级加攻击",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n点「强化」，装备等级 +1，攻击跟着涨，到 +5 封顶。代码点：等级是运行时状态，材料金币是门槛。\n\n## 要建什么\n沿用 equipment_manager，加等级字典和 enhance。\n\n## 完整代码\n```gdscript\nextends Node\n\nconst ENHANCE_MAX := 5\nconst MATERIAL := \"stone\"  # 强化材料\nvar level: Dictionary = {\"weapon\": 0, \"armor\": 0, \"ring\": 0}\n\nfunc enhance_cost(slot: String) -> int:\n    return 20 * (int(level.get(slot, 0)) + 1)  # 一级20、二级40\n\nfunc enhance(slot: String) -> bool:\n    if equipped.get(slot, \"\") == \"\":\n        return false  # 没穿东西\n    var lv: int = int(level.get(slot, 0))\n    if lv >= ENHANCE_MAX:\n        return false  # 满级\n    if InventoryManager.get_item_count(MATERIAL) <= 0:\n        return false  # 没材料\n    var cost := enhance_cost(slot)\n    if not EconomyManager.spend_gold(cost):\n        return false  # 没钱\n    InventoryManager.remove_item(MATERIAL, 1)  # 扣材料\n    level[slot] = lv + 1  # 等级加一\n    print(equipped[slot], \" 强化到 +\", level[slot])\n    return true\n\nfunc enhance_attack(slot: String) -> int:\n    var data: EquipData = equips.get(equipped.get(slot, \"\"), null)\n    if data == null:\n        return 0\n    return int(level.get(slot, 0)) * 2  # 每级加 2 点攻击\n```\n\n## 逐行拆解\n- 等级按部位存 —— 换装备时等级归零，除非你想做「继承强化」。\n- 门槛四道 —— 有装备、没满级、有材料、有钱，缺一不可。\n- 先扣后加 —— 顺序与交易一致，失败就什么都不动。\n- 强化加成单独算 —— get_total 里加上 enhance_attack，基础值和强化分开。\n\n## 三个动手实验\n- 强化到 +5，再点一次，看是否正确拒绝。\n- 把材料判断删掉，看能不能白嫖强化。\n- 加一个 20% 失败率（randf() < 0.8），失败了不扣等级。\n\n## 一句话记住\n强化四道门：有装备、没满级、有材料、有钱，过了才加一。\n\n## 常见错误\n- 材料扣了但金币不够，材料白丢。\n- 强化等级存进资源，所有同名装备一起变。\n- 满级没判断，一直加下去。\n\n## 它在完整功能里的位置\nG05 是功能10 的成长线，ZG10 把穿脱、属性、耐久、强化收成一个装备面板。\n"
 },
 {
  "id": "ZG10",
  "title": "装备组装",
  "series": "功能10 装备",
  "stage": "2D",
  "category": "物品与背包",
  "lesson_no": 6,
  "tags": [
   "组装",
   "EquipmentManager",
   "UI",
   "存档",
   "面板"
  ],
  "summary": "把数据、穿脱、属性、耐久、强化拼成装备面板，并跟着存档走",
  "updated": "2026-12-24",
  "content": "## 本课只做一件事\n按 I 开装备面板：三个部位、可穿列表、总属性、耐久条、修理和强化按钮。代码点：数据变了发信号，界面只刷新受影响的那一格。\n\n## 要建什么\nequipment_manager.gd（autoload，G01–G05 合并）、equip_panel.tscn（CanvasLayer + 三格 + 列表）、SaveData 加一个 equipped 字段。\n\n## 完整代码\n```gdscript\nextends Node  # 装备总控，autoload\n\nsignal slot_changed(slot: String)\nsignal stats_changed(attack: int, defense: int, max_health: int)\n\nfunc _after_change(slot: String) -> void:\n    slot_changed.emit(slot)  # 只通知变了的那一格\n    stats_changed.emit(get_total(\"attack\"), get_total(\"defense\"), get_total(\"max_health\"))\n\nfunc export_equipment() -> Dictionary:\n    var out: Dictionary = {}\n    for slot in equipped:\n        if equipped[slot] == \"\":\n            continue  # 空部位不存\n        out[slot] = {\n            \"id\": equipped[slot],\n            \"durability\": int(durability.get(slot, 0)),\n            \"level\": int(level.get(slot, 0)),\n        }\n    return out\n\nfunc import_equipment(saved: Dictionary) -> void:\n    for slot in equipped:\n        equipped[slot] = \"\"  # 先清空，免得叠在老装备上\n        durability[slot] = 0\n        level[slot] = 0\n    for slot in saved:\n        var row: Dictionary = saved[slot]\n        if not equips.has(row.get(\"id\", \"\")):\n            continue  # 存档里有、资源里没有，跳过\n        equipped[slot] = row[\"id\"]\n        durability[slot] = int(row.get(\"durability\", 0))\n        level[slot] = int(row.get(\"level\", 0))\n    for slot in equipped:\n        _after_change(slot)  # 逐个刷新界面\n```\n\n## 逐行拆解\n- 信号带部位 —— 界面只刷一格，装备多了也不卡。\n- 存档只存三样 —— 编号、耐久、等级，资源本身不用存。\n- 读档先清空 —— 不然老装备会留在空部位上。\n- 缺资源就跳过 —— 删掉一件装备不该让存档打不开。\n\n## 三个动手实验\n- 把读档前的清空删掉，看会不会出现「脱不掉的幽灵装备」。\n- 把 slot_changed 改成不带参数的整体刷新，比较两种写法。\n- 在 stats_changed 里更新 HUD，看战斗数值跟着变没有。\n\n## 一句话记住\n装备系统 = 两本账（穿什么、剩多少耐久）+ 一条信号 + 一份最小存档。\n\n## 常见错误\n- 存档里存资源对象，JSON 转不了。\n- 换装不发信号，界面显示旧数据。\n- 读档不清理空部位，装备越读越多。\n\n## 它在完整功能里的位置\n这就是原功能10 的 EquipmentManager，功能3 的背包、功能8 的金币、功能4 的存档全在它周围。\n"
 }
];
