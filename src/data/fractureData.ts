import { FractureClass, ModelCandidate, CodeBlock } from '../types';

export const FRACTURE_CLASSES: FractureClass[] = [
  {
    id: 'avulsion',
    nameEn: 'Avulsion Fracture',
    nameZh: '撕脱性骨折',
    descriptionZh: '肌腱或韧带强力牵拉，使骨质附着处发生部分或全部剥离、脱落。常见于剧烈运动。',
    descriptionEn: 'A component of bone is pulled away from the main bone structure by severe tendon or ligament force traction. Highly common in intensive athletic activities.',
    clinicalSignificanceZh: '多发生在关节韧带附着点周围，需要评估关节稳定度和韧带撕裂。早期固定至关重要。',
    clinicalSignificanceEn: 'Occurs primarily around joint connection points. Essential to assess joint stability and potential ligament tears. Early fixation is crucial.',
    difficultyToDetect: 'Hard',
    commonSitesZh: '踝关节、手指、髂骨前下棘、膝关节韧带附着点',
    commonSitesEn: 'Ankle joints, fingers, anterior inferior iliac spine, knee ligament attachments',
    severity: 'Moderate'
  },
  {
    id: 'chipped',
    nameEn: 'Chipped Fracture',
    nameZh: '骨折碎屑 / 崩屑骨折',
    descriptionZh: '骨骼关节边缘或骨突处因外力剥落极小的骨碎片，常见于手指、腕关节或踝部。',
    descriptionEn: 'A tiny bone fragment chips off near joint margins or prominent bony edges, frequently observed in fingers, wrists, or ankles.',
    clinicalSignificanceZh: '体积微小，在X光片上极易漏诊，容易形成“游离体”导致关节交锁或无菌性炎症。',
    clinicalSignificanceEn: ' Extremely small sizes mean they are easily missed on standard X-rays, leading to loose bodies causing joint lockups or sterile inflammation.',
    difficultyToDetect: 'Hard',
    commonSitesZh: '指骨、髌骨边缘、跗骨、腕骨',
    commonSitesEn: 'Phalanges, patellar margins, tarsal bones, carpal bones',
    severity: 'Low'
  },
  {
    id: 'comminuted',
    nameEn: 'Comminuted Fracture',
    nameZh: '粉碎性骨折',
    descriptionZh: '骨质破裂成三块或三块以上的多块骨折片。多由高能量钝重暴力直接撞击引起。',
    descriptionEn: 'The bone structure is crushed or splintered into three or more distinct fragments. Usually caused by direct high-energy impacts.',
    clinicalSignificanceZh: '属于不稳定骨折，常合并周围软组织严重挫伤与血管神经损伤，多需内固定手术。',
    clinicalSignificanceEn: 'Classified as an unstable fracture. Frequently combined with severe peripheral soft tissue contusions or neurovascular damage, requiring open reduction internal fixation surgery.',
    difficultyToDetect: 'Easy',
    commonSitesZh: '股骨干、胫骨干、肱骨、颅骨',
    commonSitesEn: 'Femoral shaft, tibial shaft, humerus, skull',
    severity: 'Critical'
  },
  {
    id: 'compression',
    nameEn: 'Compression Fracture',
    nameZh: '压缩性骨折',
    descriptionZh: '骨质因纵向重压而塌陷、压扁，最常见于骨质疏松老年人的椎骨或高空坠落伤。',
    descriptionEn: 'The bone drops in height or is collapsed due to severe axial loading forces. Extremely common in osteoporotic spinal vertebrae or high-altitude falls.',
    clinicalSignificanceZh: '可压迫脊髓神经，引起放射痛或下肢运动感觉障碍。临床常用微创骨水泥灌注成形术疗效极佳。',
    clinicalSignificanceEn: 'May compress the spinal cord/nerve roots, prompting radicular pain or lower limb motor deficits. Vertebroplasty or kyphoplasty typically yields excellent clinical outcomes.',
    difficultyToDetect: 'Medium',
    commonSitesZh: '胸椎、腰椎、跟骨、胫骨髁',
    commonSitesEn: 'Thoracic vertebrae, lumbar vertebrae, calcaneus, tibial condyle',
    severity: 'High'
  },
  {
    id: 'greenstick',
    nameEn: 'Greenstick Fracture',
    nameZh: '青枝骨折',
    descriptionZh: '骨骼像一根新鲜嫩绿的树枝，一侧骨折，另一侧弯曲但未完全折断。好发于儿童。',
    descriptionEn: 'An incomplete fracture where one cortex breaks while the other cortex only bends but remains intact, analogous to a fresh green branch. Common in children.',
    clinicalSignificanceZh: '小儿骨骼韧性强、有机成分多，此骨折极易变形却不易彻底移位，保守外固定复位后愈合快，塑形良好。',
    clinicalSignificanceEn: 'Pediatric bones have high elasticity and fibrous content, meaning they deform easily but resist major displacement. Fast healing with excellent remodeling via cast immobilization.',
    difficultyToDetect: 'Medium',
    commonSitesZh: '桡骨、尺骨、锁骨、胫骨',
    commonSitesEn: 'Radius, ulna, clavicle, tibia',
    severity: 'Low'
  },
  {
    id: 'hairline',
    nameEn: 'Hairline (Stress) Fracture',
    nameZh: '发丝样 / 裂纹骨折 (疲劳骨折)',
    descriptionZh: '骨密度上表现为极细、如头发丝的连续线痕，骨结构基本完整，未移位。常源于长期机械性慢性劳损。',
    descriptionEn: 'A minor, hair-thin linear fissure on the bone with no displacement. Frequently caused by cumulative, repetitive workload.',
    clinicalSignificanceZh: '常在早期X光下呈阴性（显微骨裂），需结合MRI或2周后复查X光看是否有“骨痂阴影”方能确诊。',
    clinicalSignificanceEn: 'Often shows negative results on early stage X-rays. Accurate diagnosis requires MRI scans or follow-up X-rays after 2 weeks to detect callus formation.',
    difficultyToDetect: 'Hard',
    commonSitesZh: '第二/三跖骨、胫骨前外侧、腓骨、腕舟骨',
    commonSitesEn: '2nd/3rd metatarsals, anterolateral tibia, fibula, scaphoid bone',
    severity: 'Low'
  },
  {
    id: 'impacted',
    nameEn: 'Impacted Fracture',
    nameZh: '嵌插性骨折',
    descriptionZh: '骨折两断端在外力作用下相互重叠挤压，一端硬质骨质嵌缩插入另一端松质骨内，较为稳定。',
    descriptionEn: 'The fracture fragments are forcefully driven directly into each other, joining together under physical weight-bearing lines. Highly stable.',
    clinicalSignificanceZh: '由于断面相互卡紧，局部异常活动常不明显。处理不当可转化为移位型。多靠石膏固定。',
    clinicalSignificanceEn: 'Because the broken ends interlock snugly, local abnormal mobility is often minimal. Dislocation can occur with bad management. Managed via cast.',
    difficultyToDetect: 'Medium',
    commonSitesZh: '股骨颈、肱骨外科颈、桡骨远端',
    commonSitesEn: 'Femoral neck, surgical neck of humerus, distal radius',
    severity: 'Moderate'
  },
  {
    id: 'oblique',
    nameEn: 'Oblique Fracture',
    nameZh: '斜行骨折',
    descriptionZh: '骨折线与骨干干轴线交叉成一定斜角（通常大于30度），骨折断面呈斜面倾斜。',
    descriptionEn: 'The fracture line circles or crosses the primary shaft of the long bone at a diagonal angle (normally > 30 degrees).',
    clinicalSignificanceZh: '不稳定骨折。受肌肉牵拉力，极易发生上下滑动错位，手法复位极其困难，通常需手术植入钢板螺钉。',
    clinicalSignificanceEn: 'Defined as an unstable fracture. Highly prone to longitudinal sliding dislocation under muscle forces. Closed reduction is very difficult; plate/screw surgery is usually indicated.',
    difficultyToDetect: 'Easy',
    commonSitesZh: '胫骨干、股骨干、肱骨干',
    commonSitesEn: 'Tibial shaft, femoral shaft, humeral shaft',
    severity: 'High'
  },
  {
    id: 'spiral',
    nameEn: 'Spiral Fracture',
    nameZh: '螺旋形骨折',
    descriptionZh: '骨折线呈向各角度旋转扭曲，多由强烈的扭转力和杠杆外力沿骨干环绕传导所致。',
    descriptionEn: 'The bone split twists around the long axis. Typically induced by severe torsion or rotational forces cascading down the bone shaft.',
    clinicalSignificanceZh: '属于极不稳定骨折，骨折线长，常合并骨端锐利导致肌肉软组织血管刺破，愈合由于受剪切力易发生延迟。',
    clinicalSignificanceEn: 'Extremely unstable with long fracture lines. Pointy bone fragments frequently puncture skin, muscle, or blood vessels. Healing can be delayed by shear loads.',
    difficultyToDetect: 'Easy',
    commonSitesZh: '胫腓骨干、股骨干、肱骨干、指骨',
    commonSitesEn: 'Tibioperoneal shaft, femoral shaft, humeral shaft, phalanges',
    severity: 'High'
  },
  {
    id: 'transverse',
    nameEn: 'Transverse Fracture',
    nameZh: '横行骨折',
    descriptionZh: '骨折线几乎垂直于骨骼长轴。多由直接敲击或水平强力打击骨面直接折断。',
    descriptionEn: 'The direct split crosses horizontally, perpendicular to the long axis of the bone. Typically results from a heavy, direct horizontal blow.',
    clinicalSignificanceZh: '复位后断面接触面积宽、对吻良好，用夹板或夹克石膏固定即可获得优越稳定性，愈合期相对较快。',
    clinicalSignificanceEn: 'Excellent interface mapping and alignment after reduction. Provides high stability with splint or cast immobilization, promoting rapid bony healing.',
    difficultyToDetect: 'Easy',
    commonSitesZh: '股骨干、尺桡骨干、肋骨、跖骨',
    commonSitesEn: 'Femoral shaft, radio-ulnar shaft, ribs, metatarsal bones',
    severity: 'Moderate'
  }
];

export const MODEL_CATALOG: ModelCandidate[] = [
  {
    name: 'convnextv2_nano.fcmae_ft_in22k_in1k',
    label: 'ConvNeXtV2-Nano',
    imgSize: 224,
    batchSize: 32,
    type: 'CNN',
    parameters: '15.6 M',
    descriptionZh: '纯卷积架构的现代巅峰。引入自监督掩码自动编码(FCMAE)，提取局部结构细节极为强劲，对边缘微小骨屑极长识别。',
    descriptionEn: 'The modern peak of pure convolutional architectures. FCMAE self-supervised pretraining provides exceptional feature extraction for subtle bone chips.'
  },
  {
    name: 'convnextv2_tiny.fcmae_ft_in22k_in1k',
    label: 'ConvNeXtV2-Tiny',
    imgSize: 224,
    batchSize: 24,
    type: 'CNN',
    parameters: '28.6 M',
    descriptionZh: '更深的ConvNeXt通道与残差编码器。是单模型高准确率实操的明星选择。',
    descriptionEn: 'Deeper ConvNeXt channels. A stellar option for balancing top-tier single model accuracy and memory scale.'
  },
  {
    name: 'maxvit_tiny_tf_224.in1k',
    label: 'MaxViT-Tiny',
    imgSize: 224,
    batchSize: 20,
    type: 'Hybrid',
    parameters: '30.9 M',
    descriptionZh: '谷歌高效混合视觉模型。通过稀疏注意力机制同时具备全局视野 and 局部关联，极佳检测骨干上的细微发丝骨折线。',
    descriptionEn: 'Google’s highly efficient hybrid model. Sparse block attention integrates both localized and global long-range details to locate thin fissures.'
  },
  {
    name: 'efficientnetv2_rw_s.ra2_in1k',
    label: 'EffNetV2-RW-S',
    imgSize: 288,
    batchSize: 16,
    type: 'CNN',
    parameters: '21.5 M',
    descriptionZh: '兼具极速推理与优秀表征，大图像尺寸(288px)捕捉超精细组织纹理。在资源受限临床设备的首选。',
    descriptionEn: 'Extremely fast inference and robust visual representations. Features larger input sizes (288px) to resolve fine textures in low-power clinical hardware.'
  },
  {
    name: 'swinv2_tiny_window8_256.ms_in1k',
    label: 'SwinV2-Tiny',
    imgSize: 256,
    batchSize: 20,
    type: 'Transformer',
    parameters: '28.3 M',
    descriptionZh: '微软移位滑窗Transformer(v2)。抗平移缩放干扰极强，多层注意力机制利于整合骨骼宏观形态和裂缝局部拓扑。',
    descriptionEn: 'Microsoft’s shifted window partition attention. Resistant to scale distortions; preserves micro-crack topology across bone junctions.'
  },
  {
    name: 'fastvit_sa12.apple_dist_in1k',
    label: 'FastViT-SA12',
    imgSize: 224,
    batchSize: 32,
    type: 'Hybrid',
    parameters: '10.9 M',
    descriptionZh: '苹果公司推出的超跑级轻量模型，融合RepMixer与注意力，微秒级极速运行。',
    descriptionEn: 'Apple’s high-speed hybrid model fusing RepMixer and structural attention to execute microsecond diagnostic passes.'
  },
  {
    name: 'tiny_vit_21m_224.dist_in22k_ft_in1k',
    label: 'TinyViT-21M',
    imgSize: 224,
    batchSize: 24,
    type: 'Hybrid',
    parameters: '21.2 M',
    descriptionZh: '基于精炼蒸馏的中型多层混合模型，收敛超快，在小样本骨骼数据集上抗过拟合表现抢眼。',
    descriptionEn: 'An aggregated model distilled from massive teacher ensembles. Convergence is lightning fast, keeping overfitting low on short clinical cohorts.'
  }
];

export const TUTORIAL_STEPS_ZH = [
  {
    id: 'setup',
    title: '📂 第一步：数据与环境搭建',
    desc: '由于大型医疗骨骼影像读写频繁，直接读取云盘较慢。代码巧妙地搜索 Google Drive 中的 "Bone Break Classification" 实拍数据，并在 Colab 中使用 `shutil.copytree` 将数据瞬间拷贝至物理本机的 SSD 高速缓存 (`/content/bone_data`)，为超参搜索提速10倍。',
    tips: '“愚公移山，先搬到家” —— 云盘虽大但连接有网络带宽限制，搬移到内存和SSD盘是一切先进AI流程的首要技巧。'
  },
  {
    id: 'hpo',
    title: '🔬 第二步：Optuna 自动化超超参搜索',
    desc: '手调神经网络参数如同盲人摸象。代码利用 Optuna 创建了一个 HPO(超参优化) 研究，依靠 TPE 采样器 (Tree-structured Parzen Estimator) 搭配 MedianPruner 中值修剪机制。若新模型在前两轮表现不佳，会被毫不留情地提前“裁员”杀死，节约算力寻遍最优的学习率、Dropout、Mixup与Focal Loss。',
    tips: '“优胜劣汰，适者生存” —— HPO 通过自适应回归猜测哪些数值配比可能使骨折F1得分高，不需要工程师日夜不眠地测试。'
  },
  {
    id: 'full_train',
    title: '🎯 第三步：解冻骨干进行多阶段精雕训练',
    desc: '首个阶段（1-4轮）只微调最顶层的分类头，冻结底层特征。第二阶段（4-25轮）则放开骨干网络 (Unfreeze Backbone) 核心受感层，并采用 AdamW 搭配 OneCycleLR(单周期余弦退火) 学习率策略：学习率先冲高到极点清理冗余权重，再缓慢滑落到低谷，实现精雕细琢的收敛。',
    tips: '“由浅入深，小步慢调” —— 大模型底层已有海量骨骼阴影的通用感知力，不能一开始就用大步调破坏它。'
  },
  {
    id: 'ensemble',
    title: '🧩 第四步：Top-K 投票模型群英会',
    desc: '个人英雄主义在此落幕。代码挑选出 Optuna 精选性能最高的 3 种异构模型（比如 ConvNeXtV2 + MaxViT + SwinV2）的交叉参数重新训练，并融合成一个集成群(Ensemble Bank)，联合得出最终骨折位置的概率，消除单一模型偶发的分类误诊。',
    tips: '“三个臭皮匠，顶个诸葛亮” —— CNN关注骨折断端边界，Transformer关注远端软组织阴影，二者合一，查缺补漏。'
  },
  {
    id: 'tta',
    title: '🔍 第五步：测试时增强 (TTA) 与终极推断',
    desc: '传统的推断只检测一次图像。这里开启 Test-Time Augmentation (TTA)：在一秒钟内，将医生上传的 X光图 分别克隆出：原图、水平水平翻转、尺度微调、顺时针偏摆10°。让集成的专家模型们对这 5 种光影状态分别诊疗并平均打分！',
    tips: '“多角度诊断，万无一失” —— 临床上医生也会用手指晃动胶片，或者换个角度看，TTA 就是神经网络在晃动脖子做立体审阅。'
  }
];

export const TUTORIAL_STEPS_EN = [
  {
    id: 'setup',
    title: '📂 Step 1: Environment & Dataset caching',
    desc: 'Reading high-resolution bones directly from cloud drives suffers from extreme bandwidth lag. The script automatically scans your Google Drive to find "Bone Break Classification" and uses `shutil.copytree` to copy files onto Colab local SSD storage (`/content/bone_data`), booting loading speeds by over 10x.',
    tips: '"Move it home before you model" — Clouddatasets have massive loading latencies over the network. Transferring them directly onto RAM/SSD is the ultimate first step of any elite healthcare imaging pipeline.'
  },
  {
    id: 'hpo',
    title: '🔬 Step 2: Automated Hyperparameter Search',
    desc: 'Manual hyperparameter tuning is like feeling for rocks in a muddy river. The code triggers an Optuna Study running a Tree-structured Parzen Estimator (TPE) sampler alongside MedianPruner thresholds. Low-performing candidates are swiftly terminated after 2 epochs, reserving valuable GPU compute to discover peak configurations.',
    tips: '"Survival of the fittest" — Optuna uses Bayesian regressions to map which coordinate distributions yield the highest macro F1 scores, eliminating tedious guesswork.'
  },
  {
    id: 'full_train',
    title: '🎯 Step 3: Deep Multi-Stage Training Classifiers',
    desc: 'Initially (Epochs 1-4), we freeze the heavy backbone parameters and only update the newly initialized classifier head. In stage two (Epochs 4-25), we run `unfreeze_backbone` alongside AdamW and a OneCycleLR learning rate schedule: sparking high learning rates early to shake out sub-optimal solutions before decaying into absolute plateaus.',
    tips: '"Take small, deliberate steps" — Pretrained backbones already maintain immense spatial awareness for shadows and tissues. We must tread softly to customize them for target labels without breaking original features.'
  },
  {
    id: 'ensemble',
    title: '🧩 Step 4: Heterogeneous Top-K Ensembles',
    desc: 'Individual models have statistical blind spots. The pipeline retrains the top 3 high-performing neural models (e.g., ConvNeXtV2 + MaxViT + SwinV2) and binds them into an Ensemble Bank, generating integrated probability matrices to wipe out false-positives of separate predictors.',
    tips: '"Multiple minds outperform a single genius" — CNN looks at sharp fracture edges; Transformer scans fuzzy tissue boundaries. Blending them provides full coverage.'
  },
  {
    id: 'tta',
    title: '🔍 Step 5: Test-Time Augmentation (TTA)',
    desc: 'Never judge a medical file on a single perspective. During TTA, one raw X-Ray is morphed five-fold: horizontal flipping, subtle cropping, or rotational swerves (+/- 10°). The ensemble bank diagnoses all 5 augmented angles and integrates their predictions into a single highly robust evaluation.',
    tips: '"Analyze from all directions" — Clinical radiologists tilt and sway bones to assess hairline fractures under light. TTA mimics this human expertise digitally.'
  }
];

export const CODE_SNIPPETS: CodeBlock[] = [
  {
    title: 'Focal Label Smooth Loss',
    zhTitle: '1. 聚焦标签平滑损失函数 (FocalLabelSmoothLoss)',
    category: 'Loss',
    descriptionZh: '在医学图像中，有些骨折情况极多（如横行骨折），有些撕脱性骨折或者发丝骨折案例非常罕见。传统 CrossEntropy 会导致模型只偏袒常见类型。本损失综合了 Focal Loss 的难易样本权重衰减，以及 Label Smoothing (标签平滑) 的泛化矫正机制。',
    descriptionEn: 'In orthopedic diagnostics, some injuries present severe class imbalances. Standard CrossEntropy biases predictions towards highly common splits. This custom loss combines the sample complexity scaling of Focal Loss with generalized label smoothing.',
    code: `class FocalLabelSmoothLoss(nn.Module):
    def __init__(self, nc, gamma=1.5, smoothing=0.1, class_weights=None):
        super().__init__()
        self.nc, self.gamma, self.smoothing = nc, gamma, smoothing
        self.register_buffer('cw', class_weights if class_weights is not None
                              else torch.ones(nc))
    def forward(self, logits, y):
        logp = F.log_softmax(logits, dim=-1); p = logp.exp()
        with torch.no_grad():
            tgt = torch.full_like(logp, self.smoothing / (self.nc - 1))
            tgt.scatter_(1, y.unsqueeze(1), 1.0 - self.smoothing)
        pt = (p * tgt).sum(-1).clamp_min(1e-8)
        # 用两端可调的 (1-pt)^gamma 让网络专注于难以识别的骨质缝隙！
        return -(tgt * logp).sum(-1).mul((1-pt).pow(self.gamma) * self.cw[y]).mean()`,
    whatsGoingOnZh: [
      'Label Smoothing (smoothing=0.1) 防范网络过度膨胀骄傲，强行让 100% 正确标签转化为 90% 并撒 10% 骨雨到其他类别上。',
      'Focal Gamma (1.5) 的系数让那些骨折折线非常微小但正确的难分类点拥有极高的权重加成，越困难的样本其惩罚越大。',
      'CW 配合 dataset_weights 自习惯处理不平衡极端的医学影像本数量分差。'
    ],
    whatsGoingOnEn: [
      'Label Smoothing (0.1) avoids peak overconfidence, redistributing 10% target density to alternative categories as safety margins.',
      'Focal Gamma (1.5) scales cross-entropy penalties by negative correct likelihood, prioritizing micro-cracks with small spatial footprints.',
      'CW vectors weight classes inversely to frequency counter tensors, handling heavy class imbalances.'
    ]
  },
  {
    title: 'Mixup Data Augmentation',
    zhTitle: '2. 混合图像数据增强 (Mixup Data)',
    category: 'Augmentation',
    descriptionZh: '如果网络总是在完整的干净图像上训练，容易发生刚性过拟合。代码在第二阶段使用了 Mixup：这是一种将两张不同的骨折影像 (比如 横断 X光 和 螺旋 X光) 以随机比例 Beta-λ 相粘合在一起，并同时使标签也成比例拉平的手段。',
    descriptionEn: 'Overfitting is a severe risk under brief orthopedic schedules. Mixup takes two disparate images (e.g., transverse & spiral fractures) and overlays them with weight scaling drawn from a Beta distribution, interpolating the hot labels in lockstep.',
    code: `def mixup_data(x, y, alpha=0.2):
    if alpha <= 0: return x, y, y, 1.0
    # 抽取 Beta 分布获取两张图像相融合的重合比例 Mix lam
    lam = np.random.beta(alpha, alpha)
    idx = torch.randperm(x.size(0), device=x.device)
    # 两张图片线性混合
    return lam * x + (1 - lam) * x[idx], y, y[idx], lam

def mixup_loss(crit, o, ya, yb, lam): 
    # 对混合后的损失函数计算也分别按照 proportional 做加权和
    return lam*crit(o, ya) + (1-lam)*crit(o, yb)`,
    whatsGoingOnZh: [
      '通过巧妙的混合，迫使 CNN/Transformer 模型在特征空间呈现线性流形平滑分布。',
      '阻断模型记忆局部背景特征，防止因为特定的患者皮肤厚度、设备杂点产生严重误诊。',
      '令网络不轻易在不确定的边缘区间输出 1 或 0 等固执推断。'
    ],
    whatsGoingOnEn: [
      'Generates continuous linear decision manifolds across spatial features, preventing extreme overconfident boundary errors.',
      'Fades background artifacts or skin tissue densities from biasing classifications.',
      'Keeps training trajectories smooth, resulting in higher macro F1 metrics.'
    ]
  },
  {
    title: 'Model EMA (Exponential Moving Average)',
    zhTitle: '3. 指数移动平均模型平滑 (EMA)',
    category: 'Optimization',
    descriptionZh: '训练神经网络时，当前轮次(Epoch)训练结果极易受到最后一个 Batch 噪声的干扰，产生性能突异抖动。指数移动平均 (EMA) 拥有一个不直接参与梯度反馈的“灵魂分身”模型，它以微弱的历史惯性 (decay=0.999) 缓慢融合在每步训得的参数。',
    descriptionEn: 'Stochastic gradients suffer from micro-batch noise, prompting validation scores to bounce erratically late in training. EMA maintains a non-gradient clone of weights that integrates parameters gradually (decay=0.999).',
    code: `class ModelEMA:
    def __init__(self, model, decay=0.999):
         # 克隆一份模型作为 EMA 承载载体，不进行 requires_grad
         self.ema = copy.deepcopy(model).eval()
         for p in self.ema.parameters(): p.requires_grad = False
         self.decay = decay
    def update(self, model):
         with torch.no_grad():
             msd = model.state_dict()
             for k, v in self.ema.state_dict().items():
                 if v.dtype.is_floating_point:
                     # 指数滚雪球衰减历史：v = decay * v + (1-decay) * current
                     v.mul_(self.decay).add_(msd[k].detach(), alpha=1-self.decay)
                 else: v.copy_(msd[k])`,
    whatsGoingOnZh: [
      'EMA 特征相当于多代权重的多时段平均，类似于数学中的“低通滤波器”。',
      '可以抑制模型在非凸复杂医疗误差曲面上的剧烈震荡，通常能够让 F1-Score 稳拿 0.5% 到 2% 的红利提升。'
    ],
    whatsGoingOnEn: [
      'Applies a low-pass mathematical filter across separate training checkpoints.',
      'Tapers down validation loss spikes, giving back 0.5% - 2% additional macro F1 margin on test arrays.'
    ]
  },
  {
    title: 'Test-Time Augmentation (TTA)',
    zhTitle: '4. 测试时增强骨科精准诊断 (TTA Inference)',
    category: 'Inference',
    descriptionZh: '进入最终临床测速。代码摒弃一击流，采用 TTA 机制。将输入的单张图像做 5 种变换，最终得到 5 份预测概率矩阵，随后进行 `Mean Prob` 求得各分类最终打分。',
    descriptionEn: 'Goes beyond single-shot inference. TTA modifies X-rays on submission, passing five geometric alterations through the neural layers. Taking the `Mean Prob` averages out local distortions.',
    code: `def _tta_probs(model, indices, img_size, batch_size):
    # 构建 5 大图像增强：拉大小、翻转、旋扭角度
    _, _, tta_tfs = build_transforms(img_size)
    sp, lo = None, None
    for tf in tta_tfs:
        ds = Subset(MultiExtImageFolder(LOCAL_DATA, transform=tf), indices)
        ld = DataLoader(ds, batch_size, shuffle=False)
        pl = []
        for imgs, y in ld:
            with autocast(): o = model(imgs.to(DEVICE))
            pl.append(F.softmax(o.float(), dim=1).cpu().numpy())
        pr = np.concatenate(pl)
        if sp is None: sp = pr
        else: sp = sp + pr # 不断重叠融合
    sp /= len(tta_tfs) # 求得五维世界的概率均值
    return sp`,
    whatsGoingOnZh: [
      '抗噪能力翻倍！在由于光照不匀、由于身体拍摄体位稍微歪斜10°的情况下展现出极高级别的容灾生存性。',
      '是各种高价值 Kaggle 比赛和高含金量临床诊断 AI 系统斩获领先的重要推演机制。'
    ],
    whatsGoingOnEn: [
      'Secures immense spatial resistance against camera alignment drift or pixel contrasts.',
      'Highly utilized in competitive medical imaging benchmarks to secure reliable, error-free diagnostic ratings.'
    ]
  }
];

export const i18n = {
  zh: {
    title: '骨科 10分类 AutoML 交互实验室',
    subtitle: '傻瓜式交互教具 • Timms多阶段训练仿真器',
    connectStatus: 'Colab GPU 激活链接: 正常',
    learnTab: '教学课堂 (AutoML 课件)',
    simulatorTab: '超参模拟实验室 (HPO Playground)',
    clinicTab: '临床影像AI诊断坊 (AI Clinic)',
    codeTab: '极简源码图解 (Code Sandbox)',
    teachTarget: '教学目标',
    teachTargetNote: '5分钟吃透AI骨折检测核心规律',
    back: '← 上一页',
    next: '下一页 →',
    paramHeading: '超参沙盒控制面板',
    configNote: 'Colab 实时参数',
    backboneLabel: '1. 神经网络核心骨干 (Network Backbone)',
    lrHeadLabel: '分类头学习率 (lr_head)',
    lrBackboneLabel: '特征解冻学习率 (lr_backbone)',
    mixupLabel: 'Mixup 混合因子 (α)',
    focalLabel: 'Focal Loss 聚焦 (γ)',
    emaToggle: '启用 ModelEMA 指数滑动平滑',
    startTrain: '🚀 开始模拟 HPO 寻优训练',
    trainingInProgress: '正在模拟训练中',
    resetStudy: '重置超参配置 / Reset Study',
    learningCurve: '实时学习曲线 (Learning Curve)',
    trialsRank: 'Optuna 实验组 (Trials Rank)',
    stdoutLogs: '终端机控制台 (Stdout Logs)',
    diagnoseTab: '🦴 临床影像 AI 智能诊断坊',
    diagnoseDesc: '体验您 Python 脚本里的极智推演！挑选下方真实临床病例或上传图片，观察测试多重增强（TTA）对微裂纹骨折识别的阻击改善表现。',
    ttaControl: '5倍测试时增强 (TTA Toggler)',
    ttaActive: 'TTA 平均计算激活',
    caseTitle: '选择临床 X-Ray 例题',
    uploadBtn: '或者手动上传自己的 X-Ray 影像胶片',
    diagnoseAct: '🔬 点击发起 AI 骨骼诊断 / Execute Diagnostics',
    scaningInProgress: '正在进行 X-Ray 智能诊断',
    diagnoseWait: '等待激发 AI 诊断',
    diagnoseWaitDesc: '点击左侧大纽扣，GPU 将启动您训练的模型库，进行多角度高精度测试增强评估！',
    diagnoseReport: '临床骨骼智能会诊建议 (Clinician Report)',
    severity: '临床紧急度',
    severityCritical: '紧急：危重不稳定',
    severityHigh: '高：严重损伤',
    severityModerate: '中等：一般错位',
    detectDifficulty: '检测难度',
    commonSites: '易发部位',
    diagSlogan: '病理病征及建议：',
    codeHeading: '🔬 极简源码图解课堂',
    codeDesc: '代码不仅是冰冷的字符，更是优美精细的数学公式。点击下方标签，查看我们如何把您的 Colab PyTorch 源码进行拆解，并配以“傻瓜式”数学交互玩具！',
    mechanics: '代码背后的玄机 / Underlying Mechanics',
    focalToy: '🎛️ 聚焦损失 Focal Loss 函数拟合玩具',
    focalToyDesc: '拖动参数，看 Focal Loss 如何拉平难易样本之间的差距',
    gammaFactor: '困难度聚焦因子 (Gamma γ)',
    gammaNote: 'γ 越强，网络越聚焦在难以识别的发丝微骨裂！',
    probFactor: '当前骨折样本判定概率 (Prob p)',
    probHard: '🚨 很难认：发丝骨折 (概率低)',
    probEasy: '💚 很好认：全粉碎性斜行骨折 (概率高)',
    focalValText: '普通 CrossEntropy 惩罚值',
    focalEmaValText: '聚焦 Focal Loss 实际惩罚值',
    mixupToy: '🎛️ 图像混合 Mixup 线性重叠效果',
    mixupToyDesc: '如何把骨骼图像 A 与骨骼图像 B 线性叠合给模型训练',
    mixupLam: '图像 A 留存权重比例 (Beta λ / Lam)',
    mixedLabel: '混合后 Mixed: '
  },
  en: {
    title: '10-Class Bone Fracture AutoML Lab',
    subtitle: 'Interactive Visual Guide • Multi-Stage Timm Simulator',
    connectStatus: 'Colab GPU Connection: Active',
    learnTab: 'Learn Pipeline',
    simulatorTab: 'HPO Playground',
    clinicTab: 'Diagnostic Clinic (TTA)',
    codeTab: 'Code Sandbox',
    teachTarget: 'Goals',
    teachTargetNote: 'Master bone fracture AI in 5 Minutes',
    back: '← Previous',
    next: 'Next →',
    paramHeading: 'Hyperparameter Controls',
    configNote: 'Colab Live Params',
    backboneLabel: '1. Neural Backbone (Network)',
    lrHeadLabel: 'Classifier Head Learning Rate (lr_head)',
    lrBackboneLabel: 'Backbone Fine-tune Learning Rate (lr_backbone)',
    mixupLabel: 'Mixup Blend Weight (α)',
    focalLabel: 'Focal Loss Gamma (γ)',
    emaToggle: 'Enable ModelEMA Smoothing',
    startTrain: '🚀 Run Simulated HPO Session',
    trainingInProgress: 'In progress',
    resetStudy: 'Reset Configuration',
    learningCurve: 'Learning Curve',
    trialsRank: 'Optuna Trials Record',
    stdoutLogs: 'Terminal stdout',
    diagnoseTab: '🦴 Clinical AI Diagnosis Lab',
    diagnoseDesc: 'Interact with your PyTorch inference script! Click on clinical presets or drag-and-drop to notice how Test-Time Augmentation (TTA) solves the hairline stress bone fracture detection challenge.',
    ttaControl: '5x Test-Time Augmentation (TTA)',
    ttaActive: 'TTA Mean Prob Enabled',
    caseTitle: 'Select Clinical X-Ray Preset',
    uploadBtn: 'Or upload your custom bone X-Ray file',
    diagnoseAct: '🔬 Run X-Ray AI Diagnostics',
    scaningInProgress: 'Running full diagnostic diagnostics',
    diagnoseWait: 'Awaiting Diagnostic Trigger',
    diagnoseWaitDesc: 'Click the primary button below. The GPU will cycle the trained models across multiple angles!',
    diagnoseReport: 'Bone Diagnostic clinician report',
    severity: 'Clinical Urgency',
    severityCritical: 'Critical: Highly Unstable',
    severityHigh: 'High: Major Fracture',
    severityModerate: 'Moderate: Minor Dislocation',
    detectDifficulty: 'Detection Difficulty',
    commonSites: 'Common Anatomies',
    diagSlogan: 'Pathology details and suggestions: ',
    codeHeading: '🔬 Code Sandboxing Explainer',
    codeDesc: 'Code is more than letters; it is a composition of fine spatial mathematics. Cycle our dissected segments below paired with dynamic sliders!',
    mechanics: 'Behind the source code / Underlying Mechanics',
    focalToy: '🎛️ Focal Loss Parameter Adjuster',
    focalToyDesc: 'Move variables to evaluate how Focal Loss resolves class disparity',
    gammaFactor: 'Focal exponent (γ)',
    gammaNote: 'Higher γ forces model focus towards microscopic hairline stress lines!',
    probFactor: 'Target confidence (Prob p)',
    probHard: '🚨 Very hard: Stress cracking (low chance)',
    probEasy: '💚 Simple: Comminuted broken bones (high chance)',
    focalValText: 'Standard CrossEntropy loss',
    focalEmaValText: 'Focal Loss weighted output',
    mixupToy: '🎛️ Mixup Data Merging Visualizer',
    mixupToyDesc: 'Evaluating how bone tissue A and tissue B are linearly combined.',
    mixupLam: 'Weight attribution lam (λ)',
    mixedLabel: 'Resulting Mixed: '
  }
};
