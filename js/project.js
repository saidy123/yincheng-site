/**
 * Project Detail Page Renderer & Desensitized Interactive Diagrams
 */
(function initProjectDetail() {
  const data = window.SITE_DATA;
  if (!data || !Array.isArray(data.projects)) return;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("id") || data.projects[0].slug;
  const idx = Math.max(
    0,
    data.projects.findIndex((p) => p.slug === slug)
  );
  const project = data.projects[idx];

  document.title = `${project.name}｜${data.profile.siteTitle}`;
  const brandNameEl = document.getElementById("brand-name-text");
  if (brandNameEl) brandNameEl.textContent = data.profile.nickname || data.profile.realName;

  document.getElementById("proj-category").textContent = project.category;
  document.getElementById("proj-badge").textContent = project.badge;
  document.getElementById("proj-title").textContent = project.name;
  document.getElementById("proj-summary").textContent = project.summary;
  document.getElementById("proj-problem").textContent = project.problem;
  document.getElementById("proj-solution").textContent = project.solution;
  document.getElementById("proj-verification").textContent = project.verification;

  document.getElementById("proj-highlights").innerHTML = project.highlights
    .map((h) => `<span class="chip">${esc(h)}</span>`)
    .join("");

  // Prev / Next links
  const prevProj = data.projects[(idx - 1 + data.projects.length) % data.projects.length];
  const nextProj = data.projects[(idx + 1) % data.projects.length];
  const prevEl = document.getElementById("prev-project-link");
  const nextEl = document.getElementById("next-project-link");
  prevEl.href = `project.html?id=${encodeURIComponent(prevProj.slug)}`;
  prevEl.textContent = `← ${prevProj.name}`;
  nextEl.href = `project.html?id=${encodeURIComponent(nextProj.slug)}`;
  nextEl.textContent = `${nextProj.name} →`;

  // Render tailored desensitized diagram / mockup per project
  const diagramTitle = document.getElementById("proj-diagram-title");
  const mount = document.getElementById("proj-diagram-mount");

  if (project.diagramType === "tpm") {
    diagramTitle.textContent = "飞达保养记录更正与 MES 同步回滚流程（演示示意）";
    mount.innerHTML = `
      <div class="flow-steps">
        <div class="flow-node">
          <span class="flow-step-num">STEP 01</span>
          <h3>更正保养记录</h3>
          <p>管理员修改关联飞达或保养时间，触发目标飞达周期重算。</p>
        </div>
        <div class="flow-node">
          <span class="flow-step-num">STEP 02</span>
          <h3>当前保养周期判定</h3>
          <p>校验记录是否落入目标飞达当前保养周期，避免跨周期误改计数。</p>
        </div>
        <div class="flow-node">
          <span class="flow-step-num">STEP 03</span>
          <h3>更新计数并同步 MES</h3>
          <p>符合当前周期时按规则更新使用计数，并推送状态至 MES 接口。</p>
        </div>
        <div class="flow-node warn">
          <span class="flow-step-num">FALLBACK</span>
          <h3>同步失败自动回滚</h3>
          <p>模拟 MES 返回超时或报错时，完整回滚本地计数更新，保持双端一致。</p>
        </div>
      </div>`;
  } else if (project.diagramType === "knowledge-qa") {
    diagramTitle.textContent = "制度表格行列溯源问答演示（点击引用标签可切换定位）";
    mount.innerHTML = `
      <div class="qa-demo-grid">
        <div class="qa-chat-box">
          <div class="qa-q">员工提问：研发部二级差旅住宿标准是多少？跨城市出差按哪版制度算？</div>
          <div class="qa-a">
            根据你所在部门权限检索最新生效版本（v2026.2）：一线城市住宿上限为 <strong>550 元/晚</strong>
            <button type="button" class="qa-cite-btn active" data-row="row-1">[表1·第1行]</button>，
            二三线城市上限为 <strong>380 元/晚</strong>
            <button type="button" class="qa-cite-btn" data-row="row-2">[表1·第2行]</button>。
            若涉及特殊项目驻场补贴，当前制度表未明确上限，建议联系行政确认
            <button type="button" class="qa-cite-btn" data-row="row-3">[提示·依据不足]</button>。
          </div>
        </div>
        <div class="qa-source-box">
          <span class="chip sky">原文依据 · 《差旅费报销制度 v2026.2》</span>
          <div class="table-scroll">
            <table class="demo-table" id="qa-source-table">
              <thead>
                <tr><th>行号</th><th>适用范围</th><th>城市级别</th><th>住宿上限</th><th>生效状态</th></tr>
              </thead>
              <tbody>
                <tr data-row-id="row-1" class="highlight-row"><td>R1</td><td>全员（二级）</td><td>一线城市</td><td>550 元/晚</td><td>现行有效</td></tr>
                <tr data-row-id="row-2"><td>R2</td><td>全员（二级）</td><td>二三线城市</td><td>380 元/晚</td><td>现行有效</td></tr>
                <tr data-row-id="row-3"><td>R3</td><td>驻场特批</td><td>—</td><td>需补充审批依据</td><td>依据不足提示</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>`;

    mount.addEventListener("click", (e) => {
      const btn = e.target.closest(".qa-cite-btn");
      if (!btn) return;
      const targetRow = btn.dataset.row;
      mount.querySelectorAll(".qa-cite-btn").forEach((b) => b.classList.toggle("active", b === btn));
      mount.querySelectorAll("#qa-source-table tbody tr").forEach((tr) => {
        tr.classList.toggle("highlight-row", tr.dataset.rowId === targetRow);
      });
    });
  } else if (project.diagramType === "procurement") {
    diagramTitle.textContent = "脱敏比价表结构示意：正式推荐 vs 固定列待确认条款";
    mount.innerHTML = `
      <div class="table-scroll">
        <table class="demo-table">
          <thead>
            <tr>
              <th>物料型号</th>
              <th>供应商</th>
              <th>阶梯单价 (1k+)</th>
              <th>可用库存</th>
              <th>已确认交期 / MOQ</th>
              <th>固定列：条款待确认参考</th>
              <th>系统筛选结论</th>
            </tr>
          </thead>
          <tbody>
            <tr class="highlight-row">
              <td>CAP-0402-100N</td>
              <td>供应商 A</td>
              <td>¥0.0185</td>
              <td>120,000</td>
              <td>3 天 / MOQ 5,000</td>
              <td>—</td>
              <td>正式推荐（条款已确认）</td>
            </tr>
            <tr>
              <td>CAP-0402-100N</td>
              <td>供应商 B</td>
              <td>¥0.0172</td>
              <td>80,000</td>
              <td>—</td>
              <td class="pending-col">交期与 MOQ 待确认（仅作参考）</td>
              <td>不计入正式推荐</td>
            </tr>
            <tr>
              <td>RES-0603-10K</td>
              <td>供应商 C</td>
              <td>¥0.0094</td>
              <td>300,000</td>
              <td>2 天 / MOQ 10,000</td>
              <td>—</td>
              <td>正式推荐（条款已确认）</td>
            </tr>
          </tbody>
        </table>
      </div>`;
  } else if (project.diagramType === "5s") {
    diagramTitle.textContent = "5S 系统双端改版对照：桌面工作台 + 现场手机扫码评价";
    mount.innerHTML = `
      <div class="dual-device-grid">
        <div class="mock-desktop">
          <div class="mock-bar">
            <span>PC 端工作台 · 检查整改与待办</span>
            <span class="mock-dots"><i></i><i></i><i></i></span>
          </div>
          <div class="mock-body">
            <div class="mock-tabs" id="mock-5s-tabs">
              <button type="button" class="mock-tab active" data-tab="todo">我的整改待办 (3)</button>
              <button type="button" class="mock-tab" data-tab="check">现场检查记录</button>
              <button type="button" class="mock-tab" data-tab="done">已闭环归档</button>
            </div>
            <div id="mock-5s-rows">
              <div class="mock-row"><span>SMT 二线物料架标识模糊</span><span class="chip">待整改 · 一键回待办</span></div>
              <div class="mock-row"><span>包装区工具定位线磨损</span><span class="chip sky">复核中 · 筛选栏直达</span></div>
              <div class="mock-row"><span>12 个核心菜单路径上线核对完成</span><span class="chip matcha">验收通过</span></div>
            </div>
          </div>
        </div>
        <div class="mock-phone">
          <div class="mock-bar">
            <span>移动端 · 扫码评价页</span>
            <span>5G</span>
          </div>
          <div class="mock-body">
            <div class="mock-phone-card">
              <strong>产线区域：SMT-B 区</strong>
              <p style="margin:0.35rem 0;color:var(--text-muted);font-size:0.78rem;">手机扫码直达区域评价，大按钮防误触</p>
              <div class="mock-stars" aria-label="五星评分">★★★★★</div>
            </div>
            <div class="mock-phone-card" style="text-align:center;">
              <span class="chip">拍照上传现场</span>
              <span class="chip sky" style="margin-left:0.3rem;">提交评价</span>
            </div>
          </div>
        </div>
      </div>`;

    const tabContent = {
      todo: [
        ["SMT 二线物料架标识模糊", "待整改 · 一键回待办", "chip"],
        ["包装区工具定位线磨损", "复核中 · 筛选栏直达", "chip sky"],
        ["12 个核心菜单路径上线核对完成", "验收通过", "chip matcha"]
      ],
      check: [
        ["仓库通道地标清洁度检查", "已派发整改", "chip sky"],
        ["装配工位静电环点检表", "符合 5S 标准", "chip matcha"]
      ],
      done: [
        ["注塑车间备品柜整理归位", "闭环完成 · 可追溯", "chip matcha"],
        ["品保实验室样件区标签更新", "闭环完成 · 可追溯", "chip matcha"]
      ]
    };

    mount.addEventListener("click", (e) => {
      const btn = e.target.closest(".mock-tab");
      if (!btn) return;
      const key = btn.dataset.tab;
      mount.querySelectorAll(".mock-tab").forEach((b) => b.classList.toggle("active", b === btn));
      const rows = tabContent[key] || tabContent.todo;
      document.getElementById("mock-5s-rows").innerHTML = rows
        .map(([title, status, cls]) => `<div class="mock-row"><span>${esc(title)}</span><span class="${cls}">${esc(status)}</span></div>`)
        .join("");
    });
  } else if (project.diagramType === "academy") {
    diagramTitle.textContent = "员工变动与开放试卷自动联动逻辑（演示示意）";
    mount.innerHTML = `
      <div class="flow-steps">
        <div class="flow-node">
          <span class="flow-step-num">ADMIN</span>
          <h3>新建普通试卷</h3>
          <p>具备公司范围权限的管理员创建试卷，默认参试范围自动设为「全体在职员工」。</p>
        </div>
        <div class="flow-node">
          <span class="flow-step-num">SCOPE</span>
          <h3>按需灵活微调</h3>
          <p>支持保留全员覆盖，或按部门/岗位按实际培训需求调整参试范围。</p>
        </div>
        <div class="flow-node">
          <span class="flow-step-num">HR EVENT</span>
          <h3>新员工入职变动</h3>
          <p>新员工入职写入档案后，系统自动扫描当前仍在开放期的符合条件试卷。</p>
        </div>
        <div class="flow-node">
          <span class="flow-step-num">EMPLOYEE</span>
          <h3>待参加列表即刻可见</h3>
          <p>无需手工补录参试名单，新员工登录员工端即可看到对应开放试卷。</p>
        </div>
      </div>`;
  } else {
    diagramTitle.textContent = "新终端接入排查与联调核查对照面板（演示示意）";
    mount.innerHTML = `
      <div class="sat-grid">
        <div class="sat-box">
          <h3>1. 终端档案核查</h3>
          <ul>
            <li>核对目标终端设备号与协议版本</li>
            <li>确认车辆归属绑定关系与状态</li>
            <li>排除档案未入库或归属错配</li>
          </ul>
        </div>
        <div class="sat-box">
          <h3>2. 有效消息与轨迹</h3>
          <ul>
            <li>查询目标时段有效上报帧记录</li>
            <li>校验定位坐标与轨迹停留计算</li>
            <li>同步记录同时间段其他终端上报</li>
          </ul>
        </div>
        <div class="sat-box">
          <h3>3. 服务状态与联调</h3>
          <ul>
            <li>核查接收服务在线与解析队列</li>
            <li>在独立演示站复现归属与停留视图</li>
            <li>输出结构化排查记录供联调闭环</li>
          </ul>
        </div>
      </div>`;
  }
})();
