export function renderPrivacyPage(container: HTMLElement): void {
  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">隐私说明（Privacy Notice）</h1>
      <p class="page-subtitle">
        Network Connection Toolkit 坚持本地优先（Local-First）与数据最小化原则。
      </p>
    </div>

    <section class="doc-surface">
      <h2>数据收集与处理承诺</h2>
      <ul style="padding-left:20px;font-size:0.92rem;">
        <li><strong>不上传配置文件：</strong>你在 YAML 配置检查器中输入或粘贴的任何内容仅在浏览器本地内存中解析，不会发送至任何远程服务器。</li>
        <li><strong>不收集订阅信息：</strong>本项目不提供订阅转换服务器，不请求、不缓存、不存储任何用户的订阅链接、节点信息、UUID 或密钥。</li>
        <li><strong>无后端数据库与账号系统：</strong>本项目为纯静态前端站点，无用户注册登录系统，无第三方广告追踪脚本。</li>
        <li><strong>本地偏好存储：</strong>仅使用浏览器 <code class="inline-code">localStorage</code> 保存深色/浅色界面主题偏好（键名 <code class="inline-code">nct-theme</code>），不包含任何敏感数据。</li>
      </ul>

      <h2 style="margin-top:20px;">外部链接说明</h2>
      <p style="font-size:0.92rem;">
        客户端资料库与品牌服务页面包含指向外部官方网站（如 GitHub、App Store 或合作服务商官网）的链接。当你点击跳转离开本页面后，你的访问将受目标网站的隐私政策约束。
      </p>
    </section>
  `;
}

export function renderDisclaimerPage(container: HTMLElement): void {
  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">免责声明（Disclaimer）</h1>
      <p class="page-subtitle">
        使用本工具箱、参考文档及外部链接前的合规与责任说明。
      </p>
    </div>

    <section class="doc-surface">
      <h2>1. 工具与技术文档用途</h2>
      <p style="font-size:0.92rem;">
        本项目提供的 YAML 配置检查工具、网络故障排查流程及客户端资料仅用于合法的网络连接诊断、开发调试与技术学习。请严格遵守你所在国家或地区的适用法律法规。
      </p>

      <h2>2. 配置兼容性声明</h2>
      <p style="font-size:0.92rem;">
        YAML 语法与常见字段校验结果仅供参考，不保证通过检查的配置能够兼容所有客户端版本、内核分支或操作系统环境。
      </p>

      <h2>3. 开源客户端与自有品牌服务说明</h2>
      <p style="font-size:0.92rem;">
        客户端资料库所列开源软件与商业客户端归各自作者或开发商所有。本项目的“品牌服务”页面用于集中展示维护团队自有网络服务品牌的官方信息；本项目的开源诊断工具与技术文档始终免费开放，与是否订阅任何服务无关。
      </p>
    </section>
  `;
}
