"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[4036],{26448:function(e,t,i){i.r(t),i.d(t,{CpkThreadInspector:function(){return R},THREAD_INSPECTOR_TAG:function(){return f},WEB_INSPECTOR_TAG:function(){return m},WebInspectorElement:function(){return L},defineWebInspector:function(){return O},ɵCpkThreadDetails:function(){return D}});var n=i(6580),s=i(96979),r=i(55075),a=i(32512),o=i(66794),d=i(90047),l=i(50714),c=i(57970),p=i(76470),h=i(80793),u=i(41923),g=i(11675);let m="cpk-web-inspector",f="cpk-thread-inspector",b="cpk:inspector:state",x="cpk:inspector:announcements",v={width:48,height:48},y={width:840,height:700},w="https://www.copilotkit.ai/talk-to-an-engineer",_="cpk:inspector:threads-example-tour:v1",k="threads-feature",T=["RUN_STARTED","RUN_FINISHED","RUN_ERROR","TEXT_MESSAGE_START","TEXT_MESSAGE_CONTENT","TEXT_MESSAGE_END","TOOL_CALL_START","TOOL_CALL_ARGS","TOOL_CALL_END","TOOL_CALL_RESULT","STATE_SNAPSHOT","STATE_DELTA","MESSAGES_SNAPSHOT","RAW_EVENT","CUSTOM_EVENT","REASONING_START","REASONING_MESSAGE_START","REASONING_MESSAGE_CONTENT","REASONING_MESSAGE_END","REASONING_END","REASONING_ENCRYPTED_VALUE","ACTIVITY_SNAPSHOT","ACTIVITY_DELTA"],S=[{id:"example-realtime-sync",name:"Realtime thread sync",agentId:k,organizationId:"example-organization",createdById:"example-user",archived:!1,createdAt:"2026-07-08T16:00:00.000Z",updatedAt:"2026-07-08T16:30:00.000Z",isExample:!0},{id:"example-manage-history",name:"Manage saved conversations",agentId:k,organizationId:"example-organization",createdById:"example-user",archived:!1,createdAt:"2026-07-07T17:45:00.000Z",updatedAt:"2026-07-07T18:15:00.000Z",isExample:!0},{id:"example-inspect-runs",name:"Inspect durable run history",agentId:k,organizationId:"example-organization",createdById:"example-user",archived:!1,createdAt:"2026-07-06T20:15:00.000Z",updatedAt:"2026-07-06T20:45:00.000Z",isExample:!0}],E={"example-realtime-sync":{messages:[{id:"example-sync-user",role:"user",content:"Resume the checkout support thread from yesterday."},{id:"example-sync-assistant",role:"assistant",content:"I found the saved thread, restored the cart state, and continued from the latest user message."}],events:[{type:"RUN_STARTED",timestamp:"2026-07-08T16:30:00.000Z",payload:{threadId:"example-realtime-sync",agentId:k}},{type:"MESSAGES_SNAPSHOT",timestamp:"2026-07-08T16:30:01.000Z",payload:{messageCount:6,source:"thread-history"}},{type:"STATE_SNAPSHOT",timestamp:"2026-07-08T16:30:02.000Z",payload:{cartId:"cart_demo_42",checkoutStep:"shipping",resumed:!0}},{type:"RUN_FINISHED",timestamp:"2026-07-08T16:30:04.000Z",payload:{status:"completed"}}],state:{cartId:"cart_demo_42",checkoutStep:"shipping",userIntent:"resume_previous_checkout",persistedThread:!0}},"example-manage-history":{messages:[{id:"example-history-user",role:"user",content:"Rename this saved support conversation for the handoff."},{id:"example-history-assistant",role:"assistant",content:"Renamed the thread and kept the prior messages available for the next session."}],events:[{type:"RUN_STARTED",timestamp:"2026-07-07T18:15:00.000Z",payload:{threadId:"example-manage-history",agentId:k}},{type:"CUSTOM_EVENT",timestamp:"2026-07-07T18:15:01.000Z",payload:{action:"thread_renamed",previousName:"Untitled",name:"Billing escalation handoff"}},{type:"RUN_FINISHED",timestamp:"2026-07-07T18:15:03.000Z",payload:{status:"completed"}}],state:{name:"Billing escalation handoff",savedMessages:14,lastHandoff:"support-team"}},"example-inspect-runs":{messages:[{id:"example-inspect-user",role:"user",content:"Why did the assistant recommend the enterprise plan?"},{id:"example-inspect-assistant",role:"assistant",content:"The recommendation came from the account size, SSO requirement, and audit-log constraint in state."}],events:[{type:"RUN_STARTED",timestamp:"2026-07-06T20:45:00.000Z",payload:{threadId:"example-inspect-runs",agentId:k}},{type:"TOOL_CALL_START",timestamp:"2026-07-06T20:45:01.000Z",payload:{toolCallId:"call_account_lookup",toolName:"lookupAccount"}},{type:"TOOL_CALL_RESULT",timestamp:"2026-07-06T20:45:02.000Z",payload:{toolCallId:"call_account_lookup",seats:220,requiresSso:!0}},{type:"RUN_FINISHED",timestamp:"2026-07-06T20:45:04.000Z",payload:{status:"completed"}}],state:{accountTier:"growth",seats:220,requiresSso:!0,auditLogsRequired:!0}}},C=[{tab:"timeline",label:"Timeline",title:"Read the run as a story",body:"The timeline turns messages, tool calls, state changes, and run markers into a scannable debugging trail."},{tab:"raw-events",label:"Raw AG-UI Events",title:"Drop into the protocol payloads",body:"Raw events show the exact AG-UI stream behind the timeline when you need to verify ordering or payload shape."},{tab:"state",label:"State",title:"Check the durable state",body:"The state tab shows the saved values that make a thread resumable across sessions."}];function $(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}let I=new WeakMap;function A(e){let t;if("object"==typeof e&&null!==e){let t=I.get(e);if(void 0!==t)return t}let i={key:"#5558B2",str:"#189370",num:"#996300",bool:"#c0333a",nil:"#838389"},n=JSON.stringify(e,null,2);if(!n)return"";let s=[],r=0,a=/("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(?:\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g;for(;null!==(t=a.exec(n));){s.push($(n.slice(r,t.index)));let e=t[0],a=i.num;e.startsWith('"')?a=e.trimEnd().endsWith(":")?i.key:i.str:"true"===e||"false"===e?a=i.bool:"null"===e&&(a=i.nil),s.push(`<span style="color:${a}">${$(e)}</span>`),r=t.index+e.length}s.push($(n.slice(r)));let o=s.join("");return"object"==typeof e&&null!==e&&I.set(e,o),o}function M(e){let t=new Date(e);if(Number.isNaN(t.getTime()))return"";let i=t.getMilliseconds().toString().padStart(3,"0");return t.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})+"."+i}var z=class extends l.oi{constructor(...e){super(...e),this.threads=[],this.selectedThreadId=null,this.errorMessage=null,this._query="",this.onSearchInput=e=>{this._query=e.target.value}}static{this.properties={threads:{attribute:!1},selectedThreadId:{attribute:!1},errorMessage:{attribute:!1},_query:{state:!0}}}static{this.styles=(0,l.iv)`
    @import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&family=Spline+Sans+Mono:wght@400;500&display=swap");

    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
    }

    .cpk-tl {
      font-family: "Plus Jakarta Sans", sans-serif;
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
      background: #f7f7f9;
    }

    /* ── Search ── */
    .cpk-tl__search {
      padding: 10px 12px;
      border-bottom: 1px solid #dbdbe5;
      flex-shrink: 0;
    }

    .cpk-tl__search-input {
      width: 100%;
      box-sizing: border-box;
      font-family: "Plus Jakarta Sans", sans-serif;
      font-size: 12px;
      padding: 7px 10px;
      border-radius: 6px;
      border: 1px solid #dbdbe5;
      background: #ffffff;
      color: #010507;
      outline: none;
      transition: border-color 0.15s;
    }

    .cpk-tl__search-input:focus {
      border-color: #bec2ff;
    }

    /* ── List ── */
    .cpk-tl__list {
      flex: 1;
      overflow-y: auto;
    }

    /* ── Thread item ── */
    .cpk-tl__item {
      padding: 11px 13px;
      cursor: pointer;
      border-bottom: 1px solid #e9e9ef;
      border-left: 3px solid transparent;
      transition: background 0.1s;
    }

    .cpk-tl__item:hover {
      background: #ffffff;
    }

    .cpk-tl__item--active {
      background: #bec2ff1a;
      border-left-color: #bec2ff;
    }

    .cpk-tl__item--active:hover {
      background: #bec2ff33;
    }

    .cpk-tl__row1 {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 3px;
    }

    .cpk-tl__name {
      font-size: 12px;
      font-weight: 500;
      color: #010507;
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .cpk-tl__name--unnamed {
      color: #838389;
      font-style: italic;
      font-weight: 400;
    }

    .cpk-tl__time {
      font-family: "Spline Sans Mono", monospace;
      font-size: 10px;
      color: #838389;
      flex-shrink: 0;
    }

    .cpk-tl__meta {
      display: flex;
      gap: 6px;
      align-items: center;
      flex-wrap: wrap;
    }

    .cpk-tl__pill {
      font-family: "Spline Sans Mono", monospace;
      font-size: 9px;
      padding: 1px 7px;
      border-radius: 4px;
      text-transform: uppercase;
      font-weight: 500;
      white-space: nowrap;
      background: #eee6fe;
      color: #57575b;
    }

    .cpk-tl__pill--example {
      background: rgba(133, 236, 206, 0.22);
      color: #189370;
    }

    /* ── Empty state ── */
    .cpk-tl__empty {
      padding: 32px 16px;
      text-align: center;
      color: #838389;
      font-size: 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }

    .cpk-tl__empty-icon {
      color: #c0c0c8;
    }
  `}relativeTime(e){let t=new Date(e),i=Math.floor((Date.now()-t.getTime())/1e3);if(i<60)return`${i}s ago`;let n=Math.floor(i/60);if(n<60)return`${n}m ago`;let s=Math.floor(n/60);return s<24?`${s}h ago`:`${Math.floor(s/24)}d ago`}get filtered(){let e=this._query.toLowerCase();return e?this.threads.filter(t=>(t.name?.toLowerCase().includes(e)??!1)||t.agentId.toLowerCase().includes(e)||t.id.toLowerCase().includes(e)):this.threads}onThreadClick(e){this.dispatchEvent(new CustomEvent("threadSelected",{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.filtered;return(0,l.dy)`
      <div class="cpk-tl">
        <!-- Search -->
        <div class="cpk-tl__search">
          <input
            type="text"
            placeholder="Search threads…"
            .value=${this._query}
            @input=${this.onSearchInput}
            class="cpk-tl__search-input"
          />
        </div>

        <!-- Thread list -->
        <div class="cpk-tl__list">
          ${e.map(e=>(0,l.dy)`
              <div
                class="cpk-tl__item ${this.selectedThreadId===e.id?"cpk-tl__item--active":""}"
                @click=${()=>this.onThreadClick(e.id)}
              >
                <div class="cpk-tl__row1">
                  <span
                    class="cpk-tl__name ${e.name?"":"cpk-tl__name--unnamed"}"
                    >${e.name??"Untitled"}</span
                  >
                  <span class="cpk-tl__time"
                    >${this.relativeTime(e.updatedAt)}</span
                  >
                </div>
                <div class="cpk-tl__meta">
                  <span class="cpk-tl__pill">${e.agentId}</span>
                  ${e.isExample?(0,l.dy)`
                          <span class="cpk-tl__pill cpk-tl__pill--example">Example</span>
                        `:l.Ld}
                </div>
              </div>
            `)}
          ${0===e.length?(0,l.dy)`
                <div class="cpk-tl__empty">
                  ${this.errorMessage?(0,l.dy)`
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          class="cpk-tl__empty-icon"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <line x1="12" y1="8" x2="12" y2="12" />
                          <line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                        <div>
                          Failed to load threads
                          <div
                            style="font-size:11px;margin-top:4px;color:#c0333a;"
                          >
                            ${this.errorMessage}
                          </div>
                        </div>
                      `:0===this.threads.length?(0,l.dy)`
                            <svg
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="1.5"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              class="cpk-tl__empty-icon"
                            >
                              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                            No threads yet
                          `:(0,l.dy)`
                            No threads match your search.
                          `}
                </div>
              `:l.Ld}
        </div>
      </div>
    `}},R=class e extends l.oi{constructor(...e){super(...e),this.threadId=null,this.provider=null,this.thread=null,this.runtimeUrl="",this.headers={},this.threadInspectionAvailable=!1,this.agentStateInput=null,this.agentEventsInput=[],this.liveMessageVersion=0,this._tab="timeline",this._fetchedMetadata=null,this._conversation=[],this._fetchedEvents=null,this._fetchedState=null,this._loadingMessages=!1,this._loadingEvents=!1,this._loadingState=!1,this._messagesError=null,this._eventsError=null,this._stateError=null,this._expandedTools=new Set,this._expandedMessages=new Set,this._expandedTimelineDetails=new Set,this._expandedRawEvents=new Set,this._showDetailPanel=!1,this._detailPanelWidth=250,this._eventsNotAvailable=!1,this._stateNotAvailable=!1,this._panelInitializing=!1,this._activatedTabs=new Set(["timeline"]),this._panelTplCache=new Map,this._timelineItemsCache=null,this._liveEventsWithSourceIndexCache=null,this._eventsFetched=!1,this._stateFetched=!1,this._lastLoadKey=null,this._lastSeenLiveMessageVersion=0,this._metadataAbort=null,this._messagesAbort=null,this._eventsAbort=null,this._stateAbort=null,this._dividerResizing=!1,this._dividerPointerId=-1,this._dividerStartX=0,this._dividerStartWidth=0,this.onDetailDividerDown=e=>{this._dividerResizing=!0,this._dividerPointerId=e.pointerId,this._dividerStartX=e.clientX,this._dividerStartWidth=this._detailPanelWidth,e.currentTarget.setPointerCapture(e.pointerId),e.preventDefault()},this.onDetailDividerMove=e=>{if(!this._dividerResizing||this._dividerPointerId!==e.pointerId)return;let t=this._dividerStartX-e.clientX;this._detailPanelWidth=Math.max(160,Math.min(400,this._dividerStartWidth+t))},this.onDetailDividerUp=e=>{if(this._dividerPointerId!==e.pointerId)return;let t=e.currentTarget;t.hasPointerCapture(this._dividerPointerId)&&t.releasePointerCapture(this._dividerPointerId),this._dividerResizing=!1}}static{this.properties={threadId:{attribute:!1},provider:{attribute:!1},thread:{attribute:!1},runtimeUrl:{attribute:!1},headers:{attribute:!1},threadInspectionAvailable:{attribute:!1},agentStateInput:{attribute:!1},agentEventsInput:{attribute:!1},liveMessageVersion:{attribute:!1},_tab:{state:!0},_fetchedMetadata:{state:!0},_conversation:{state:!0},_fetchedEvents:{state:!0},_fetchedState:{state:!0},_loadingMessages:{state:!0},_loadingEvents:{state:!0},_loadingState:{state:!0},_messagesError:{state:!0},_eventsError:{state:!0},_stateError:{state:!0},_expandedTools:{state:!0},_expandedMessages:{state:!0},_expandedTimelineDetails:{state:!0},_expandedRawEvents:{state:!0},_showDetailPanel:{state:!0},_detailPanelWidth:{state:!0},_eventsNotAvailable:{state:!0},_stateNotAvailable:{state:!0},_panelInitializing:{state:!0},_activatedTabs:{state:!0}}}static{this.COLLAPSE_THRESHOLD=800}static{this.TAB_LIST=[{id:"timeline",label:"Timeline"},{id:"raw-events",label:"Raw AG-UI Events"},{id:"state",label:"State"}]}static{this.providerIds=new WeakMap}static{this.nextProviderId=1}static providerLoadKey(t){if(!t)return"provider:none";let i=e.providerIds.get(t);return i||(i=e.nextProviderId,e.nextProviderId+=1,e.providerIds.set(t,i)),[`provider:${i}`,t.getThreadMetadata?"metadata:1":"metadata:0",t.getMessages?"messages:1":"messages:0",t.getEvents?"events:1":"events:0",t.getState?"state:1":"state:0"].join("|")}static headersLoadKey(e){return JSON.stringify(Object.entries(e).sort(([e],[t])=>e.localeCompare(t)))}renderTabContent(e){return"timeline"===e?this.renderTimeline():"state"===e?this.renderState():this.renderEvents()}activateTab(e){if(this._tab===e)return;let t=!this._activatedTabs.has(e);this._tab=e,t&&(this._panelInitializing=!0,requestAnimationFrame(()=>{this._activatedTabs=new Set([...this._activatedTabs,e]),this._panelInitializing=!1})),this.maybeFetchTabData(e)}selectTab(e){this.activateTab(e)}maybeFetchTabData(e){this.threadId&&("timeline"!==e&&"raw-events"!==e||this._eventsFetched?"state"!==e||this._stateFetched||(this._stateFetched=!0,this.fetchState(this.threadId)):(this._eventsFetched=!0,this.fetchEvents(this.threadId)))}static{this.styles=(0,l.iv)`
    @import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&family=Spline+Sans+Mono:wght@400;500&display=swap");

    /* ── Root ────────────────────────────────────────────────────────── */
    :host {
      display: flex;
      flex-direction: row;
      overflow: hidden;
    }

    .cpk-td {
      font-family: "Plus Jakarta Sans", sans-serif;
      font-size: 13px;
      display: flex;
      flex-direction: row;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #ffffff;
    }

    /* ── Left area ───────────────────────────────────────────────────── */
    .cpk-td__left {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    /* ── Tab bar header ──────────────────────────────────────────────── */
    .cpk-td__tabs-header {
      /* No top/right padding so tabs and toggle sit flush against the
         top and right edges of the inspector. */
      padding: 0 0 0 12px;
      border-bottom: 1px solid #dbdbe5;
      flex-shrink: 0;
      display: flex;
      align-items: stretch;
    }

    .cpk-td__tab-group {
      display: flex;
      gap: 0;
      margin-bottom: -1px;
      /* Allow the tab list to shrink rather than pushing the panel-toggle
         button past the right edge of the inspector when horizontal space
         gets tight (the drawer being open eats noticeably into width). */
      min-width: 0;
      flex-shrink: 1;
      overflow: hidden;
    }

    .cpk-td__tab {
      font-family: "Plus Jakarta Sans", sans-serif;
      font-size: 11px;
      font-weight: 500;
      padding: 10px 12px;
      border: none;
      border-bottom: 2px solid transparent;
      cursor: pointer;
      background: transparent;
      color: #838389;
      transition:
        color 0.12s,
        border-color 0.12s;
      white-space: nowrap;
    }

    .cpk-td__tab:hover {
      color: #010507;
    }

    .cpk-td__tab--active {
      color: #010507;
      border-bottom-color: #bec2ff;
    }

    /* Toggle is a separate control, not a tab — so it does NOT use the
       tabs' bottom-border active indicator. Instead, a subtle filled
       state communicates "the drawer is open," and a vertical separator
       on the left visually divorces it from the tab group. */
    .cpk-td__panel-toggle {
      margin-left: auto;
      align-self: stretch;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 12px;
      border: none;
      border-left: 1px solid #dbdbe5;
      background: transparent;
      color: #838389;
      cursor: pointer;
      flex-shrink: 0;
      transition:
        color 0.12s,
        background 0.12s;
    }
    .cpk-td__panel-toggle:hover {
      color: #010507;
      background: #f4f4f9;
    }
    .cpk-td__panel-toggle--active {
      color: #5558b2;
      background: #eee6fe;
    }
    .cpk-td__panel-toggle--active:hover {
      background: #e4d8fc;
    }

    /* ── Scrollable content ──────────────────────────────────────────── */
    .cpk-td__content {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    /* Pin direct children so expanded tool bodies don't get flex-shrunk. */
    .cpk-td__content > * {
      flex-shrink: 0;
    }

    .cpk-td__metadata-strip {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      padding: 10px 16px;
      border-bottom: 1px solid #e9e9ef;
      background: #fbfbfd;
      flex-shrink: 0;
    }

    .cpk-td__metadata-pills {
      display: flex;
      gap: 6px;
      flex: 1;
      flex-wrap: wrap;
      min-width: 0;
    }

    .cpk-td__metadata-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      max-width: 220px;
      padding: 3px 7px;
      border: 1px solid #e9e9ef;
      border-radius: 5px;
      background: #ffffff;
      color: #57575b;
      font-family: "Spline Sans Mono", monospace;
      font-size: 10px;
      white-space: nowrap;
    }

    .cpk-td__metadata-label {
      color: #838389;
      text-transform: uppercase;
      font-size: 9px;
    }

    .cpk-td__metadata-value {
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /*
     * Each tab's content is wrapped in this panel so the keep-mounted
     * inactive panels can be hidden via display:none without disturbing
     * the gap between visible siblings. The flex column + gap gives each
     * conversation item / event row breathing room (the cpk-td__content
     * rule above no longer reaches them now that they are nested inside
     * the per-panel wrapper).
     */
    .cpk-td__panel {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .cpk-td__panel > * {
      flex-shrink: 0;
    }

    /* ── Empty state ─────────────────────────────────────────────────── */
    .cpk-td__empty-state {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: #838389;
      font-size: 13px;
      padding: 40px 0;
    }

    .cpk-td__empty-hint {
      font-size: 11px;
      color: #838389;
      text-align: center;
      max-width: 220px;
      line-height: 1.5;
    }

    /* ── Status messages ─────────────────────────────────────────────── */
    .cpk-td__status {
      padding: 16px;
      font-size: 12px;
      color: #838389;
      text-align: center;
    }

    .cpk-td__status--error {
      color: #c0333a;
    }

    /* ── Conversation bubbles ────────────────────────────────────────── */
    .cpk-td__bubble {
      display: flex;
      margin-bottom: 2px;
    }

    .cpk-td__bubble--user {
      justify-content: flex-end;
    }

    .cpk-td__bubble--assistant {
      justify-content: flex-start;
    }

    .cpk-td__bubble-inner {
      padding: 9px 14px;
      max-width: 75%;
      font-size: 13px;
      line-height: 1.55;
    }

    .cpk-td__bubble-inner--user {
      background: #eee6fe;
      color: #57575b;
      border-radius: 10px 10px 3px 10px;
    }

    .cpk-td__show-more {
      display: inline-block;
      margin-top: 4px;
      font-size: 11px;
      font-weight: 500;
      color: #57575b;
      cursor: pointer;
      text-decoration: underline;
      text-underline-offset: 2px;
    }

    .cpk-td__bubble-inner--assistant {
      background: #f7f7f9;
      color: #010507;
      border-radius: 10px 10px 10px 3px;
      border: 1px solid #e9e9ef;
    }

    /* ── Tool call blocks ────────────────────────────────────────────── */
    .cpk-td__tool-block {
      border: 1px solid #e9e9ef;
      border-radius: 6px;
      overflow: hidden;
    }

    .cpk-td__tool-header {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      background: rgba(133, 236, 206, 0.15);
      cursor: pointer;
      font-size: 11px;
      user-select: none;
    }

    .cpk-td__tool-header:hover {
      background: rgba(133, 236, 206, 0.22);
    }

    .cpk-td__tool-name {
      font-family: "Spline Sans Mono", monospace;
      font-size: 10px;
      font-weight: 500;
      color: #189370;
      text-transform: uppercase;
      flex: 1;
    }

    .cpk-td__tool-status {
      font-family: "Spline Sans Mono", monospace;
      font-size: 9px;
      text-transform: uppercase;
      color: #189370;
    }

    .cpk-td__tool-status--pending {
      color: #996300;
    }

    .cpk-td__tool-chevron {
      color: #838389;
      font-size: 10px;
    }

    .cpk-td__tool-body {
      padding: 8px 10px;
      border-top: 1px solid #e9e9ef;
      background: #ffffff;
    }

    .cpk-td__tool-section-label {
      font-family: "Spline Sans Mono", monospace;
      font-size: 9px;
      font-weight: 500;
      color: #838389;
      text-transform: uppercase;
      margin-bottom: 4px;
      letter-spacing: 0.3px;
    }

    .cpk-td__tool-pre {
      margin: 0;
      font-family: "Spline Sans Mono", monospace;
      font-size: 10px;
      background: #f7f7f9;
      padding: 6px 8px;
      border-radius: 4px;
      overflow-x: auto;
      white-space: pre-wrap;
      word-break: break-all;
      color: #010507;
      line-height: 1.6;
    }

    /* ── Tool call group ─────────────────────────────────────────────── */
    .cpk-td__tool-group {
      border: 1px solid #e9e9ef;
      border-radius: 6px;
      overflow: hidden;
    }

    .cpk-td__tool-group-header {
      padding: 5px 10px;
      background: rgba(133, 236, 206, 0.15);
      font-family: "Spline Sans Mono", monospace;
      font-size: 10px;
      color: #189370;
      text-transform: uppercase;
      font-weight: 500;
      border-bottom: 1px solid #e9e9ef;
    }

    .cpk-td__tool-group .cpk-td__tool-block {
      border: none;
      border-bottom: 1px solid #e9e9ef;
      border-radius: 0;
    }

    .cpk-td__tool-group .cpk-td__tool-block:last-child {
      border-bottom: none;
    }

    /* ── Inline chips (reasoning / state update) ─────────────────────── */
    .cpk-td__inline-chip {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 5px 0;
      color: #838389;
      font-family: "Spline Sans Mono", monospace;
      font-size: 9px;
      text-transform: uppercase;
    }

    .cpk-td__inline-chip::before,
    .cpk-td__inline-chip::after {
      content: "";
      flex: 1;
      height: 1px;
      background: #e9e9ef;
    }

    /* ── Interaction timeline ───────────────────────────────────────── */
    .cpk-td__timeline-item {
      border: 1px solid #e9e9ef;
      border-radius: 6px;
      background: #ffffff;
      overflow: hidden;
    }

    .cpk-td__timeline-item--warning {
      border-color: rgba(250, 95, 103, 0.35);
      background: rgba(250, 95, 103, 0.04);
    }

    .cpk-td__timeline-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 7px 10px;
      background: #f7f7f9;
    }

    .cpk-td__timeline-kind {
      font-family: "Spline Sans Mono", monospace;
      font-size: 9px;
      font-weight: 600;
      text-transform: uppercase;
      color: #5558b2;
    }

    .cpk-td__timeline-title {
      flex: 1;
      min-width: 0;
      font-size: 12px;
      font-weight: 500;
      color: #010507;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .cpk-td__timeline-time {
      font-family: "Spline Sans Mono", monospace;
      font-size: 9px;
      color: #838389;
      flex-shrink: 0;
    }

    .cpk-td__timeline-body {
      margin: 0;
      padding: 0 10px 9px;
      font-size: 12px;
      line-height: 1.55;
      color: #57575b;
      white-space: pre-wrap;
      word-break: break-word;
    }

    .cpk-td__timeline-toolbar {
      display: flex;
      gap: 6px;
      margin-left: auto;
    }

    .cpk-td__timeline-bulk-toggle {
      margin: 0;
      padding: 4px 8px;
      border: 1px solid #dcdce8;
      border-radius: 6px;
      background: #ffffff;
      color: #36363a;
      cursor: pointer;
      font-family: "Inter", sans-serif;
      font-size: 11px;
      font-weight: 600;
      line-height: 1.2;
    }

    .cpk-td__timeline-bulk-toggle:hover {
      border-color: rgba(85, 88, 178, 0.38);
      background: #f7f7ff;
      color: #010507;
    }

    .cpk-td__timeline-bulk-toggle:disabled {
      cursor: not-allowed;
      opacity: 0.45;
    }

    .cpk-td__source-link {
      margin: 0;
      padding: 0;
      border: none;
      background: transparent;
      color: #5558b2;
      cursor: pointer;
      font-family: "Spline Sans Mono", monospace;
      font-size: 9px;
      text-decoration: underline;
      text-underline-offset: 2px;
      flex-shrink: 0;
    }

    .cpk-td__source-link:hover {
      color: #010507;
    }

    .cpk-td__timeline-details-toggle {
      margin: 0;
      padding: 5px 10px;
      border: none;
      background: #ffffff;
      color: #5558b2;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-family: "Inter", sans-serif;
      font-size: 12px;
      font-weight: 600;
      line-height: 1.2;
      width: 100%;
    }

    .cpk-td__timeline-details-toggle:hover {
      background: #f7f7ff;
      color: #010507;
    }

    .cpk-td__timeline-details-toggle svg {
      width: 12px;
      height: 12px;
      stroke-width: 2;
    }

    /* ── Generative UI ──────────────────────────────────────────────── */
    @keyframes cpk-genui-enter {
      from {
        opacity: 0;
        transform: translateY(8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .cpk-td__genui {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 4px 16px 8px;
      animation: cpk-genui-enter 0.25s cubic-bezier(0.16, 1, 0.3, 1) both;
    }

    .cpk-td__genui-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: 4px;
      background: #eee6fe;
      color: #57575b;
      font-size: 10px;
      font-weight: 600;
      align-self: flex-start;
    }

    .cpk-td__genui-card {
      overflow: hidden;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
      background: #fff;
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.08);
    }

    .cpk-td__genui-placeholder {
      padding: 8px 12px;
      border-radius: 8px;
      border: 1px solid #ede9fe;
      background: #f5f3ff;
      color: #7c3aed;
      font-size: 11px;
    }

    /* ── AG-UI Events ────────────────────────────────────────────────── */
    .cpk-td__event {
      flex-shrink: 0;
      border: 1px solid #e9e9ef;
      border-radius: 6px;
      overflow: hidden;
      /*
       * content-visibility: auto lets the browser skip layout + paint for
       * off-screen events while keeping them in the DOM (so scroll size
       * stays correct). Without this, switching back to AG-UI Events on a
       * thread with hundreds of events triggers a full layout pass over
       * every event row, which on Martha's intelligence-backed example
       * shows up as a multi-second freeze each time the panel becomes
       * visible. The intrinsic-size hint avoids the visible jump as the
       * browser swaps in real heights when items scroll into view.
       */
      content-visibility: auto;
      contain-intrinsic-size: 0 80px;
    }

    .cpk-td__event-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 5px 10px;
    }

    .cpk-td__event-type {
      font-family: "Spline Sans Mono", monospace;
      font-size: 9px;
      font-weight: 500;
      text-transform: uppercase;
    }

    .cpk-td__event-time {
      font-family: "Spline Sans Mono", monospace;
      font-size: 9px;
      color: #838389;
    }

    .cpk-td__event-payload {
      margin: 0;
      font-family: "Spline Sans Mono", monospace;
      font-size: 10px;
      line-height: 1.6;
      white-space: pre-wrap;
      word-break: break-all;
      color: #57575b;
      padding: 8px 10px;
      border-top: 1px solid #e9e9ef;
    }

    /* ── JSON block (agent state) ────────────────────────────────────── */
    .cpk-td__json-block {
      margin: 0;
      font-family: "Spline Sans Mono", monospace;
      font-size: 11px;
      line-height: 1.8;
      white-space: pre-wrap;
      word-break: break-all;
      color: #57575b;
    }

    /* ── Resize divider ──────────────────────────────────────────────── */
    /* Floats over the drawer's left edge so the toggle and the drawer
       touch directly without a 4px flex-gap between them. The hit zone
       is wider than its visual hint to make it easy to grab. */
    .cpk-td__detail-divider {
      position: absolute;
      top: 0;
      bottom: 0;
      left: -3px;
      width: 7px;
      cursor: col-resize;
      background: transparent;
      z-index: 5;
    }

    .cpk-td__detail-divider:hover {
      background: rgba(190, 194, 255, 0.3);
    }

    /* ── Right detail panel ──────────────────────────────────────────── */
    .cpk-td__detail {
      flex-shrink: 0;
      overflow: hidden;
      background: #f7f7f9;
      display: flex;
      flex-direction: column;
      gap: 0;
      padding: 0;
      box-sizing: border-box;
      position: relative;
      /* Slide open/closed via width + padding transition. When closed,
         width and padding are 0 so the drawer fully collapses. */
      transition:
        width 220ms cubic-bezier(0.4, 0, 0.2, 1),
        padding 220ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    .cpk-td__detail[data-open="true"] {
      overflow-y: auto;
      padding: 16px;
    }

    .cpk-tdp__section-title {
      font-family: "Spline Sans Mono", monospace;
      font-size: 10px;
      font-weight: 500;
      color: #838389;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      margin-bottom: 8px;
    }

    .cpk-tdp__divider {
      height: 1px;
      background: #dbdbe5;
      margin: 14px 0;
    }

    .cpk-tdp__row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding: 3px 0;
      gap: 8px;
    }

    .cpk-tdp__label {
      color: #838389;
      font-size: 11px;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .cpk-tdp__value {
      color: #010507;
      font-family: "Spline Sans Mono", monospace;
      font-size: 11px;
      text-align: right;
      min-width: 0;
    }

    .cpk-tdp__value--truncate {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 130px;
    }

    .cpk-tdp__value--wrap {
      white-space: normal;
      word-break: break-all;
      text-align: right;
    }
  `}updated(e){let t=this.currentLoadKey();t!==this._lastLoadKey?(this._lastLoadKey=t,this._lastSeenLiveMessageVersion=this.liveMessageVersion,this.resetLoadedThreadData(),this.threadId?(this.fetchMetadata(this.threadId),this.canFetchEvents()?(this._eventsFetched=!0,this.fetchEvents(this.threadId)):this.fetchMessages(this.threadId)):(this._fetchedMetadata=null,this._conversation=[])):this.threadId&&this.liveMessageVersion!==this._lastSeenLiveMessageVersion&&(this._lastSeenLiveMessageVersion=this.liveMessageVersion,this._messagesAbort?.abort(),this._messagesAbort=null,this.fetchMessages(this.threadId,!0))}canFetchMessages(){return!!this.provider?.getMessages||!!this.runtimeUrl&&this.threadInspectionAvailable}canFetchEvents(){return!!this.provider?.getEvents||!!this.runtimeUrl&&this.threadInspectionAvailable}canFetchState(){return!!this.provider?.getState||!!this.runtimeUrl&&this.threadInspectionAvailable}currentLoadKey(){return[this.threadId??"thread:none",e.providerLoadKey(this.provider),`runtime:${this.runtimeUrl}`,`headers:${e.headersLoadKey(this.headers)}`,`inspect:${this.threadInspectionAvailable?"1":"0"}`].join("||")}resetLoadedThreadData(){this._tab="timeline",this._activatedTabs=new Set(["timeline"]),this._panelTplCache=new Map,this._timelineItemsCache=null,this._liveEventsWithSourceIndexCache=null,this._expandedTools=new Set,this._expandedMessages=new Set,this._expandedTimelineDetails=new Set,this._expandedRawEvents=new Set,this._metadataAbort?.abort(),this._metadataAbort=null,this._messagesAbort?.abort(),this._messagesAbort=null,this._eventsAbort?.abort(),this._eventsAbort=null,this._stateAbort?.abort(),this._stateAbort=null,this._eventsFetched=!1,this._stateFetched=!1,this._eventsNotAvailable=!1,this._stateNotAvailable=!1,this._loadingMessages=!1,this._loadingEvents=!1,this._loadingState=!1,this._messagesError=null,this._eventsError=null,this._stateError=null,this._fetchedMetadata=null,this._conversation=[],this._fetchedEvents=null,this._fetchedState=null}async fetchMetadata(e){if(!this.provider?.getThreadMetadata)return;this._metadataAbort?.abort();let t=new AbortController;this._metadataAbort=t;try{let i=await this.provider.getThreadMetadata(e,{signal:t.signal});if(t.signal.aborted||this.threadId!==e)return;this._fetchedMetadata=i}catch(t){if(t instanceof Error&&"AbortError"===t.name||this.threadId!==e)return;this._fetchedMetadata=null}}async fetchMessages(e,t=!1){if(!this.canFetchMessages()){t||(this._conversation=[]);return}this._messagesAbort?.abort();let i=new AbortController;this._messagesAbort=i,t||(this._loadingMessages=!0,this._messagesError=null);try{let t=this.provider?.getMessages?await this.provider.getMessages(e,{signal:i.signal}):await this.fetchRuntimeMessages(e,i.signal);if(i.signal.aborted||this.threadId!==e)return;this._conversation=this.mapMessages(t)}catch(e){if(e instanceof Error&&"AbortError"===e.name)return;t||(this._messagesError=e instanceof Error?e.message:"Failed to load messages",this._conversation=[])}finally{t||i.signal.aborted||(this._loadingMessages=!1)}}async fetchEvents(e){if(!this.canFetchEvents()){this._fetchedEvents=null;return}this._eventsAbort?.abort();let t=new AbortController;this._eventsAbort=t,this._loadingEvents=!0,this._eventsError=null;try{let i=this.provider?.getEvents?{status:"available",events:await this.provider.getEvents(e,{signal:t.signal})}:await this.fetchRuntimeEvents(e,t.signal);if(t.signal.aborted||this.threadId!==e)return;if("not-available"===i.status){this._eventsNotAvailable=!0,this._fetchedEvents=[],this.canFetchMessages()&&this.fetchMessages(e);return}let n=this.mapApiEvents(i.events);this._fetchedEvents=n,0===n.length&&this.canFetchMessages()&&this.fetchMessages(e)}catch(t){if(t instanceof Error&&"AbortError"===t.name||this.threadId!==e)return;this._eventsError=t instanceof Error?t.message:"Failed to load events",this._fetchedEvents=[],this.canFetchMessages()&&this.fetchMessages(e)}finally{t.signal.aborted||this.threadId!==e||(this._loadingEvents=!1)}}async fetchState(e){if(!this.canFetchState()){this._fetchedState=null;return}this._stateAbort?.abort();let t=new AbortController;this._stateAbort=t,this._loadingState=!0,this._stateError=null;try{let i=this.provider?.getState?{status:"available",state:await this.provider.getState(e,{signal:t.signal})}:await this.fetchRuntimeState(e,t.signal);if(t.signal.aborted||this.threadId!==e)return;if("not-available"===i.status){this._stateNotAvailable=!0,this._fetchedState=null;return}this._fetchedState=i.state??null}catch(t){if(t instanceof Error&&"AbortError"===t.name||this.threadId!==e)return;this._stateError=t instanceof Error?t.message:"Failed to load state",this._fetchedState=null}finally{t.signal.aborted||this.threadId!==e||(this._loadingState=!1)}}async fetchRuntimeMessages(e,t){let i=await fetch(this.getThreadInspectionUrl(e,"messages"),{headers:{...this.headers},signal:t});if(!i.ok)throw Error(`HTTP ${i.status}`);return(await i.json()).messages}async fetchRuntimeEvents(e,t){let i=await fetch(this.getThreadInspectionUrl(e,"events"),{headers:{...this.headers},signal:t});if(501===i.status)return{status:"not-available"};if(!i.ok)throw Error(`HTTP ${i.status}`);return{status:"available",events:(await i.json()).events}}async fetchRuntimeState(e,t){let i=await fetch(this.getThreadInspectionUrl(e,"state"),{headers:{...this.headers},signal:t});if(501===i.status)return{status:"not-available"};if(!i.ok)throw Error(`HTTP ${i.status}`);return{status:"available",state:(await i.json()).state??null}}getThreadInspectionUrl(e,t){return`${this.runtimeUrl.replace(/\/+$/,"")}/threads/${encodeURIComponent(e)}/${t}`}mapMessages(e){let t=[],i=new Map;for(let n of e)if("user"===n.role&&n.content)t.push({id:n.id,type:"user",content:n.content,createdAt:""});else if("assistant"===n.role){if(n.toolCalls?.length)for(let e of n.toolCalls){let n={};if("string"==typeof e.args)try{n=JSON.parse(e.args)}catch(t){console.error("[CopilotKit Inspector] Failed to parse tool-call arguments",{toolCallId:e.id,raw:e.args,error:t}),n={__parseError:!0,__raw:e.args}}else n=e.args;let s={id:e.id,type:"tool_call",toolName:e.name,toolCallId:e.id,arguments:n,result:null,createdAt:""};i.set(e.id,s),t.push(s)}n.content&&t.push({id:n.id,type:"assistant",content:n.content,createdAt:""})}else if("activity"===n.role)t.push({id:n.id,type:"generative-ui",activityType:n.activityType??"unknown",createdAt:""});else if("tool"===n.role&&n.toolCallId){let e=i.get(n.toolCallId);if(e)try{e.result=JSON.parse(n.content??"{}")}catch(t){console.error("[CopilotKit Inspector] Failed to parse tool-call result content",{toolCallId:n.toolCallId,raw:n.content,error:t}),e.result={__parseError:!0,__raw:n.content??null}}}return t}mapApiEvents(e){return e.map((e,t)=>{let{type:i,timestamp:n,payload:s,...r}=e;return{type:"string"==typeof i?i:"UNKNOWN",timestamp:"string"==typeof n||"number"==typeof n?n:Date.now(),payload:s??r,sourceIndex:t+1,rawEvent:e}})}get activeTimelineItems(){return this.timelineItemsForEvents(this.activeEvents)}timelineItemsForEvents(e){if(this._timelineItemsCache?.events===e)return this._timelineItemsCache.items;let t=this.timelineItemsFromEvents(e);return this._timelineItemsCache={events:e,items:t},t}timelineItemsFromEvents(e){if(0===e.length)return[];let t=[],i=new Map,n=new Map,s=(e,t)=>{for(let i of t){let t=e[i];if("string"==typeof t)return t}return null},r=e=>e.sourceIndex??0,a=(e,i,n,s="warning")=>{let a=r(e);t.push({id:`warning-${a}-${t.length}`,kind:"warning",title:i,body:n,timestamp:e.timestamp,sourceIndex:a,severity:s})},o=(e,n)=>{let a=r(e),o=s(e.payload,["messageId","message_id","id"])??`message-${a}`,d=i.get(o);return d||(d={id:`message-${o}`,kind:"message",title:`${n||"message"} message`,body:"",timestamp:e.timestamp,sourceIndex:a},i.set(o,d),t.push(d)),d},d=e=>{let i=r(e),a=s(e.payload,["toolCallId","tool_call_id","id","callId"])??`tool-${i}`,o=n.get(a);return o||(o={id:`tool-${a}`,kind:"tool",title:s(e.payload,["toolCallName","toolName","name","functionName"])??"Tool call",body:"",timestamp:e.timestamp,sourceIndex:i},n.set(a,o),t.push(o)),o};for(let i of e){let{type:e,payload:n}=i,l=r(i);if("UNKNOWN"===e){a(i,"Unknown AG-UI event","The event is missing a string type and could not be normalized.");continue}if("RUN_STARTED"===e||"STEP_STARTED"===e){t.push({id:`${e}-${l}`,kind:"run",title:"RUN_STARTED"===e?"Run started":"Step started",timestamp:i.timestamp,sourceIndex:l,details:n});continue}if("RUN_FINISHED"===e||"STEP_FINISHED"===e){t.push({id:`${e}-${l}`,kind:"run",title:"RUN_FINISHED"===e?"Run finished":"Step finished",timestamp:i.timestamp,sourceIndex:l,details:n});continue}if("RUN_ERROR"===e||"ERROR"===e){t.push({id:`${e}-${l}`,kind:"warning",title:"Run error",body:s(n,["message","error","description"])??"",timestamp:i.timestamp,sourceIndex:l,severity:"error",details:n});continue}if("TEXT_MESSAGE_START"===e){o(i,s(n,["role"])??"assistant");continue}if("TEXT_MESSAGE_CONTENT"===e){let e=o(i,s(n,["role"])??"assistant");e.body=`${e.body??""}${s(n,["delta","content","text"])??""}`;continue}if("TEXT_MESSAGE_END"===e){o(i,s(n,["role"])??"assistant");continue}if("TOOL_CALL_START"===e){d(i);continue}if("TOOL_CALL_ARGS"===e){let e=d(i),t=s(n,["args","arguments","delta"])??("object"==typeof n.args?JSON.stringify(n.args):null);t&&(e.rawArgs=`${e.rawArgs??""}${t}`,e.body=e.rawArgs);continue}if("TOOL_CALL_END"===e){let e=d(i);if(e.rawArgs)try{JSON.parse(e.rawArgs)}catch{a(i,"Could not decode tool call arguments",e.rawArgs)}continue}if("TOOL_CALL_RESULT"===e){let e=d(i),t=s(n,["result","content","delta"]);if(t){e.body=e.body?`${e.body}
Result: ${t}`:`Result: ${t}`;try{JSON.parse(t)}catch{a(i,"Could not decode tool result",t)}}continue}if(e.startsWith("STATE_")){t.push({id:`${e}-${l}`,kind:"state",title:"STATE_SNAPSHOT"===e?"State snapshot captured":"State delta captured",timestamp:i.timestamp,sourceIndex:l,details:n});continue}t.push({id:`event-${l}`,kind:"event",title:e,timestamp:i.timestamp,sourceIndex:l,details:n})}return t}get renderItems(){let e=this._conversation,t=[],i=new Set;for(let n of e){if("agent_responded"===n.type)continue;if("tool_call"!==n.type||!n.groupId){t.push(n);continue}if(i.has(n.groupId))continue;i.add(n.groupId);let s={type:"tool_call_group",id:n.groupId,items:e.filter(e=>"tool_call"===e.type&&e.groupId===n.groupId)};t.push(s)}return t}get activityCounts(){let e=0,t=0,i=0;for(let n of this._conversation)("user"===n.type||"assistant"===n.type)&&e++,"tool_call"===n.type&&t++,"generative-ui"===n.type&&i++;return{messages:e,toolCalls:t,generativeUi:i}}get duration(){let e=this.metadata;if(!e?.createdAt||!e?.updatedAt)return"—";let t=new Date(e.updatedAt).getTime()-new Date(e.createdAt).getTime();if(t<0)return"—";if(t<1e3)return`${t}ms`;let i=Math.floor(t/1e3);return i<60?`${i}s`:`${Math.floor(i/60)}m ${i%60}s`}toggleToolExpand(e){let t=new Set(this._expandedTools);t.has(e)?t.delete(e):t.add(e),this._expandedTools=t}toggleMessageExpand(e){let t=new Set(this._expandedMessages);t.has(e)?t.delete(e):t.add(e),this._expandedMessages=t}toggleTimelineDetails(e){let t=new Set(this._expandedTimelineDetails);t.has(e)?t.delete(e):t.add(e),this._expandedTimelineDetails=t}expandTimelineDetails(e){this._expandedTimelineDetails=new Set([...this._expandedTimelineDetails,...e])}collapseTimelineDetails(e){let t=new Set(this._expandedTimelineDetails);for(let i of e)t.delete(i);this._expandedTimelineDetails=t}toggleRawEventDetails(e){let t=new Set(this._expandedRawEvents);t.has(e)?t.delete(e):t.add(e),this._expandedRawEvents=t}expandRawEventDetails(e){this._expandedRawEvents=new Set([...this._expandedRawEvents,...e])}collapseRawEventDetails(e){let t=new Set(this._expandedRawEvents);for(let i of e)t.delete(i);this._expandedRawEvents=t}rawEventId(e){return`raw-event-${e.sourceIndex??e.timestamp??e.type}`}get activeEvents(){if(this._eventsNotAvailable)return[];let e=this._fetchedEvents??this.agentEventsInput??[];if(e.every(e=>null!=e.sourceIndex))return e;if(this._liveEventsWithSourceIndexCache?.events===e)return this._liveEventsWithSourceIndexCache.indexedEvents;let t=e.map((e,t)=>null==e.sourceIndex?{...e,sourceIndex:t+1}:e);return this._liveEventsWithSourceIndexCache={events:e,indexedEvents:t},t}get activeState(){return this._stateNotAvailable?null:this._fetchedState??this.agentStateInput??null}hasRenderableState(){let e=this.activeState;return!!e&&"object"==typeof e&&Object.keys(e).length>0}shortId(e){return e?e.length>20?e.slice(0,8)+"…":e:"—"}get metadata(){return this._fetchedMetadata??this.thread??null}fmtTime(e){if(!e)return"—";let t=new Date(e);return Number.isNaN(t.getTime())?"—":t.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}render(){return(0,l.dy)`
      <div class="cpk-td">
        <!-- ── Left area: tabs + content ─────────────────────────────────── -->
        <div class="cpk-td__left">
          <!-- Tab bar -->
          <div class="cpk-td__tabs-header">
            <div class="cpk-td__tab-group" role="tablist">
              ${e.TAB_LIST.map(e=>(0,l.dy)`
                  <button
                    role="tab"
                    class="cpk-td__tab ${this._tab===e.id?"cpk-td__tab--active":""}"
                    @click=${()=>this.activateTab(e.id)}
                  >
                    ${e.label}
                  </button>
                `)}
            </div>
            ${this.renderPanelToggle()}
          </div>
          ${this.renderMetadataStrip()}

          <!-- Scrollable content -->
          <div class="cpk-td__content">
            ${this._panelInitializing?(0,l.dy)`
                    <div class="cpk-td__status">Loading…</div>
                  `:l.Ld}
            ${e.TAB_LIST.map(e=>this._activatedTabs.has(e.id)?(0,l.dy)`<div
                    class="cpk-td__panel"
                    style=${this._tab!==e.id||this._panelInitializing?"display:none":""}
                  >
                    ${this.renderTabContent(e.id)}
                  </div>`:l.Ld)}
          </div>
        </div>

        <!--
          Drawer always rendered so width animates between 0 and its
          target. Divider lives INSIDE the drawer and is absolutely
          positioned over its left edge so the toggle (rightmost of the
          tab row) and the drawer touch with no flex-gap between them.
        -->
        <div
          class="cpk-td__detail"
          data-open=${this._showDetailPanel?"true":"false"}
          style="width:${this._showDetailPanel?this._detailPanelWidth:0}px"
          aria-hidden=${this._showDetailPanel?"false":"true"}
        >
          ${this._showDetailPanel?(0,l.dy)`
                <div
                  class="cpk-td__detail-divider"
                  @pointerdown=${this.onDetailDividerDown}
                  @pointermove=${this.onDetailDividerMove}
                  @pointerup=${this.onDetailDividerUp}
                  @pointercancel=${this.onDetailDividerUp}
                ></div>
              `:l.Ld}
          ${this.renderDetailPanel()}
        </div>
      </div>
    `}renderMetadataStrip(){let e=this.metadata,t=[{label:"Thread",value:e?.id??this.threadId},{label:"Agent",value:e?.agentId},{label:"End user",value:e?.endUserId??e?.createdById},{label:"Status",value:e?.status}].filter(e=>null!=e.value&&""!==e.value),i=this.renderActiveBulkControls();return 0===t.length&&i===l.Ld?l.Ld:(0,l.dy)`
      <div class="cpk-td__metadata-strip" aria-label="Thread metadata">
        <div class="cpk-td__metadata-pills">
          ${t.map(e=>(0,l.dy)`
              <span class="cpk-td__metadata-pill" title=${e.value??""}>
                <span class="cpk-td__metadata-label">${e.label}</span>
                <span class="cpk-td__metadata-value"
                  >${this.shortId(e.value)}</span
                >
              </span>
            `)}
        </div>
        ${i}
      </div>
    `}renderActiveBulkControls(){if(this._eventsNotAvailable)return l.Ld;if("raw-events"===this._tab)return this.renderRawEventBulkControls();if("timeline"!==this._tab)return l.Ld;let e=this.timelineItemsForEvents(this.activeEvents).filter(e=>e.details).map(e=>e.id);return e.length<=1?l.Ld:(0,l.dy)`<div class="cpk-td__timeline-toolbar">
      <button
        type="button"
        class="cpk-td__timeline-bulk-toggle"
        ?disabled=${e.every(e=>this._expandedTimelineDetails.has(e))}
        @click=${()=>this.expandTimelineDetails(e)}
      >
        Expand all
      </button>
      <button
        type="button"
        class="cpk-td__timeline-bulk-toggle"
        ?disabled=${e.every(e=>!this._expandedTimelineDetails.has(e))}
        @click=${()=>this.collapseTimelineDetails(e)}
      >
        Collapse all
      </button>
    </div>`}renderRawEventBulkControls(){let e=this.activeEvents.map(e=>this.rawEventId(e));return e.length<=1?l.Ld:(0,l.dy)`<div class="cpk-td__timeline-toolbar">
      <button
        type="button"
        class="cpk-td__timeline-bulk-toggle"
        ?disabled=${e.every(e=>this._expandedRawEvents.has(e))}
        @click=${()=>this.expandRawEventDetails(e)}
      >
        Expand all
      </button>
      <button
        type="button"
        class="cpk-td__timeline-bulk-toggle"
        ?disabled=${e.every(e=>!this._expandedRawEvents.has(e))}
        @click=${()=>this.collapseRawEventDetails(e)}
      >
        Collapse all
      </button>
    </div>`}revealSourceEvent(e){this._activatedTabs=new Set([...this._activatedTabs,"raw-events"]),this._tab="raw-events",this.requestUpdate(),requestAnimationFrame(()=>{this.shadowRoot?.querySelector(`[data-source-index="${e}"]`)?.scrollIntoView?.({block:"center"})})}renderTimeline(){if(this._loadingEvents)return(0,l.dy)`
        <div class="cpk-td__status">Loading timeline…</div>
      `;if(this._eventsError)return(0,l.dy)`<div class="cpk-td__status cpk-td__status--error">
        ${this._eventsError}
      </div>`;if(this._eventsNotAvailable)return this._conversation.length>0||this._loadingMessages?this.renderConversation():(0,l.dy)`
        <div class="cpk-td__empty-state">
          <span>Timeline event history not available</span>
          <span class="cpk-td__empty-hint"
            >This runtime doesn't yet expose per-thread AG-UI events. Check State for
            the latest snapshot when available.</span
          >
        </div>
      `;let e=this.activeEvents,t=this.getCachedPanelTpl("timeline",[e,this._expandedTimelineDetails]);if(t)return t;let i=this.timelineItemsForEvents(e);return 0===i.length?this._conversation.length>0||this._loadingMessages?this.renderConversation():(0,l.dy)`
        <div class="cpk-td__empty-state">
          <span>No timeline events captured</span>
          <span class="cpk-td__empty-hint"
            >Timeline rows are normalized from AG-UI events. Open Raw AG-UI Events or
            State to inspect the available thread data.</span
          >
        </div>
      `:this.cachedPanelTpl("timeline",[e,this._expandedTimelineDetails],()=>(0,l.dy)`${i.map(e=>this.renderTimelineItem(e))}`)}renderTimelineItem(e){let t="warning"===e.kind,i=this._expandedTimelineDetails.has(e.id);return(0,l.dy)`
      <div
        class="cpk-td__timeline-item ${t?"cpk-td__timeline-item--warning":""}"
      >
        <div class="cpk-td__timeline-header">
          <span class="cpk-td__timeline-kind"
            >${"error"===e.severity?"error":e.kind}</span
          >
          <span class="cpk-td__timeline-title">${e.title}</span>
          <button
            type="button"
            class="cpk-td__source-link"
            @click=${()=>this.revealSourceEvent(e.sourceIndex)}
          >
            Source event #${e.sourceIndex}
          </button>
          <span class="cpk-td__timeline-time"
            >${M(e.timestamp)}</span
          >
        </div>
        ${e.details?(0,l.dy)`<button
                type="button"
                class="cpk-td__timeline-details-toggle"
                aria-expanded=${i?"true":"false"}
                @click=${()=>this.toggleTimelineDetails(e.id)}
              >
                ${i?(0,l.dy)`
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      `:(0,l.dy)`
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      `}
                <span>${i?"Hide details":"Show details"}</span>
              </button>`:l.Ld}
        ${e.body?(0,l.dy)`<div class="cpk-td__timeline-body">${e.body}</div>`:l.Ld}
        ${e.details&&i?(0,l.dy)`<pre class="cpk-td__timeline-body">${(0,h.A)(A(e.details))}</pre>`:l.Ld}
      </div>
    `}renderConversation(){return this._loadingMessages?(0,l.dy)`
        <div class="cpk-td__status">Loading messages…</div>
      `:this._messagesError?(0,l.dy)`<div class="cpk-td__status cpk-td__status--error">
        ${this._messagesError}
      </div>`:0===this._conversation.length?(0,l.dy)`
        <div class="cpk-td__empty-state">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span>No messages yet</span>
        </div>
      `:this.cachedPanelTpl("timeline-fallback",[this._conversation,this._expandedTools,this._expandedMessages],()=>(0,l.dy)`${this.renderItems.map(e=>this.renderRenderItem(e))}`)}cachedPanelTpl(e,t,i){let n=this.getCachedPanelTpl(e,t);if(n)return n;let s=i();return this._panelTplCache.set(e,{key:t,tpl:s}),s}getCachedPanelTpl(e,t){let i=this._panelTplCache.get(e);return i&&i.key.length===t.length&&i.key.every((e,i)=>e===t[i])?i.tpl:null}renderRenderItem(e){switch(e.type){case"user":case"assistant":return this.renderBubble(e);case"tool_call":return this.renderToolBlock(e);case"tool_call_group":return this.renderToolGroup(e);case"reasoning":return(0,l.dy)`<div class="cpk-td__inline-chip">
          <span>Reasoned for ${e.duration}</span>
        </div>`;case"state_update":return(0,l.dy)`
          <div class="cpk-td__inline-chip">
            <span>Updated agent state</span>
          </div>
        `;case"generative-ui":return this.renderGenerativeUI(e);case"agent_responded":return l.Ld}}renderBubble(t){let i="user"===t.type,n=e.COLLAPSE_THRESHOLD,s=this._expandedMessages.has(t.id),r=t.content.length>n,a=r&&!s?t.content.slice(0,n)+"…":t.content;return(0,l.dy)`
      <div
        class="cpk-td__bubble ${i?"cpk-td__bubble--user":"cpk-td__bubble--assistant"}"
      >
        <div
          class="cpk-td__bubble-inner ${i?"cpk-td__bubble-inner--user":"cpk-td__bubble-inner--assistant"}"
        >
          ${a}
          ${r?(0,l.dy)`<span
                class="cpk-td__show-more"
                @click=${()=>this.toggleMessageExpand(t.id)}
                >${s?"Show less":"Show more"}</span
              >`:l.Ld}
        </div>
      </div>
    `}renderToolBlock(e){let t=this._expandedTools.has(e.id);return(0,l.dy)`
      <div class="cpk-td__tool-block">
        <div
          class="cpk-td__tool-header"
          @click=${()=>this.toggleToolExpand(e.id)}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path
              d="M1 9C1 9 2 7 5 7C8 7 9 9 9 9M5 1C5 1 7 2.5 7 4.5C7 6.5 5 7 5 7C5 7 3 6.5 3 4.5C3 2.5 5 1 5 1Z"
              stroke="#189370"
              stroke-width="1.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span class="cpk-td__tool-name">${e.toolName}</span>
          ${e.result||Object.keys(e.arguments).length>0?(0,l.dy)`
                  <span class="cpk-td__tool-status">DONE</span>
                `:(0,l.dy)`
                  <span class="cpk-td__tool-status cpk-td__tool-status--pending">PENDING</span>
                `}
          <span class="cpk-td__tool-chevron">${t?"▾":"▸"}</span>
        </div>
        ${t?(0,l.dy)`
              <div class="cpk-td__tool-body">
                <div class="cpk-td__tool-section-label">Arguments</div>
                <pre class="cpk-td__tool-pre">
${(0,h.A)(A(e.arguments))}</pre
                >
                ${e.result?(0,l.dy)`
                      <div
                        class="cpk-td__tool-section-label"
                        style="margin-top:8px"
                      >
                        Result
                      </div>
                      <pre class="cpk-td__tool-pre">
${(0,h.A)(A(e.result))}</pre
                      >
                    `:l.Ld}
              </div>
            `:l.Ld}
      </div>
    `}renderToolGroup(e){return(0,l.dy)`
      <div class="cpk-td__tool-group">
        <div class="cpk-td__tool-group-header">
          ${e.items.length} tool call${1!==e.items.length?"s":""}
        </div>
        ${e.items.map(e=>this.renderToolBlock(e))}
      </div>
    `}renderGenerativeUI(e){return(0,l.dy)`
      <div class="cpk-td__genui">
        <div class="cpk-td__genui-badge">
          <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
          Generative UI
        </div>
        <div class="cpk-td__genui-placeholder">
          ${e.activityType} — rendered in chat
        </div>
      </div>
    `}renderState(){if(this._loadingState)return(0,l.dy)`
        <div class="cpk-td__status">Loading state…</div>
      `;if(this._stateError)return(0,l.dy)`<div class="cpk-td__status cpk-td__status--error">
        ${this._stateError}
      </div>`;if(this._stateNotAvailable)return(0,l.dy)`
        <div class="cpk-td__empty-state">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          </svg>
          <span>State history not available</span>
          <span class="cpk-td__empty-hint"
            >This runtime doesn't yet expose per-thread agent state. Available when
            running against the in-memory runner.</span
          >
        </div>
      `;if(!this.hasRenderableState())return(0,l.dy)`
        <div class="cpk-td__empty-state">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          </svg>
          <span>No state captured</span>
          <span class="cpk-td__empty-hint"
            >Emitted live from STATE_SNAPSHOT events.</span
          >
        </div>
      `;let e=this.activeState;return this.cachedPanelTpl("state",[e],()=>(0,l.dy)`<pre class="cpk-td__json-block">
${(0,h.A)(A(e))}</pre
      >`)}renderEvents(){if(this._loadingEvents)return(0,l.dy)`
        <div class="cpk-td__status">Loading events…</div>
      `;if(this._eventsError)return(0,l.dy)`<div class="cpk-td__status cpk-td__status--error">
        ${this._eventsError}
      </div>`;if(this._eventsNotAvailable)return(0,l.dy)`
        <div class="cpk-td__empty-state">
          <span>Event history not available</span>
          <span class="cpk-td__empty-hint"
            >This runtime doesn't yet expose per-thread AG-UI events. Available when
            running against the in-memory runner.</span
          >
        </div>
      `;let e=this.activeEvents;return 0===e.length?(0,l.dy)`
        <div class="cpk-td__empty-state">
          <span>No events captured</span>
          <span class="cpk-td__empty-hint"
            >Events are recorded live. Run the agent to see them here.</span
          >
        </div>
      `:this.cachedPanelTpl("raw-events",[e,this._expandedRawEvents],()=>(0,l.dy)`${e.map(e=>{var t;let{bg:i,fg:n}=(t=e.type).startsWith("TEXT_MESSAGE")?{bg:"#EEE6FE",fg:"#57575B"}:t.startsWith("TOOL_CALL")?{bg:"rgba(133,236,206,0.15)",fg:"#189370"}:t.startsWith("STATE")?{bg:"rgba(190,194,255,0.102)",fg:"#5558B2"}:"RUN_ERROR"===t||"ERROR"===t?{bg:"rgba(250,95,103,0.13)",fg:"#c0333a"}:t.startsWith("RUN_")||t.startsWith("STEP_")?{bg:"rgba(255,172,77,0.2)",fg:"#996300"}:{bg:"#F7F7F9",fg:"#838389"},s=this.rawEventId(e),r=this._expandedRawEvents.has(s);return(0,l.dy)`
          <div class="cpk-td__event" data-source-index=${e.sourceIndex}>
            <div class="cpk-td__event-header" style="background:${i}">
              <span class="cpk-td__event-type" style="color:${n}"
                >${e.type}</span
              >
              <span class="cpk-td__event-time"
                >${M(e.timestamp)}</span
              >
            </div>
            <button
              type="button"
              class="cpk-td__timeline-details-toggle"
              aria-expanded=${r?"true":"false"}
              @click=${()=>this.toggleRawEventDetails(s)}
            >
              ${r?(0,l.dy)`
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    `:(0,l.dy)`
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    `}
              <span>${r?"Hide details":"Show details"}</span>
            </button>
            ${r?(0,l.dy)`<pre class="cpk-td__event-payload">${(0,h.A)(A(e.rawEvent??e))}</pre>`:l.Ld}
          </div>
        `})}`)}renderPanelToggle(){return(0,l.dy)`
      <button
        class="cpk-td__panel-toggle ${this._showDetailPanel?"cpk-td__panel-toggle--active":""}"
        @click=${()=>{this._showDetailPanel=!this._showDetailPanel}}
        title="Toggle thread details"
        type="button"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <line x1="15" y1="3" x2="15" y2="21" />
        </svg>
      </button>
    `}renderDetailPanel(){let e=this.activityCounts,t=this.metadata;return(0,l.dy)`
      <!-- Thread -->
      <div class="cpk-tdp__section-title">Thread</div>
      <div class="cpk-tdp__row">
        <span class="cpk-tdp__label">ID</span>
        <span class="cpk-tdp__value cpk-tdp__value--wrap"
          >${this.shortId(t?.id)}</span
        >
      </div>
      <div class="cpk-tdp__row">
        <span class="cpk-tdp__label">Name</span>
        <span class="cpk-tdp__value">${t?.name??"—"}</span>
      </div>
      <div class="cpk-tdp__row">
        <span class="cpk-tdp__label">Agent</span>
        <span class="cpk-tdp__value cpk-tdp__value--truncate"
          >${t?.agentId??"—"}</span
        >
      </div>
      <div class="cpk-tdp__row">
        <span class="cpk-tdp__label">End user</span>
        <span class="cpk-tdp__value cpk-tdp__value--truncate"
          >${t?.endUserId??"—"}</span
        >
      </div>
      <div class="cpk-tdp__row">
        <span class="cpk-tdp__label">Created by</span>
        <span class="cpk-tdp__value cpk-tdp__value--truncate"
          >${t?.createdById??"—"}</span
        >
      </div>
      <div class="cpk-tdp__row">
        <span class="cpk-tdp__label">Status</span>
        <span class="cpk-tdp__value cpk-tdp__value--truncate"
          >${t?.status??"—"}</span
        >
      </div>

      <div class="cpk-tdp__divider"></div>

      <!-- Timestamps -->
      <div class="cpk-tdp__section-title">Timestamps</div>
      <div class="cpk-tdp__row">
        <span class="cpk-tdp__label">Created</span>
        <span class="cpk-tdp__value">${this.fmtTime(t?.createdAt)}</span>
      </div>
      <div class="cpk-tdp__row">
        <span class="cpk-tdp__label">Updated</span>
        <span class="cpk-tdp__value">${this.fmtTime(t?.updatedAt)}</span>
      </div>
      <div class="cpk-tdp__row">
        <span class="cpk-tdp__label">Duration</span>
        <span class="cpk-tdp__value">${this.duration}</span>
      </div>

      <div class="cpk-tdp__divider"></div>

      <!-- Activity -->
      <div class="cpk-tdp__section-title">Activity</div>
      <div class="cpk-tdp__row">
        <span class="cpk-tdp__label">Messages</span>
        <span class="cpk-tdp__value">${e.messages}</span>
      </div>
      <div class="cpk-tdp__row">
        <span class="cpk-tdp__label">Tool calls</span>
        <span class="cpk-tdp__value">${e.toolCalls}</span>
      </div>
      <div class="cpk-tdp__row">
        <span class="cpk-tdp__label">AG-UI events</span>
        <span class="cpk-tdp__value">${this.activeEvents.length}</span>
      </div>
    `}},P=class extends l.oi{constructor(...e){super(...e),this.memories=[],this.search="",this.kind="all",this.onSearchInput=e=>{this.search=e.target.value},this.onKindClick=e=>{let t=e.target.closest("[data-kind]");t&&(this.kind=t.dataset.kind)}}static{this.properties={memories:{attribute:!1},search:{state:!0},kind:{state:!0}}}static{this.styles=(0,l.iv)`
    @import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&family=Spline+Sans+Mono:wght@400;500&display=swap");

    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
    }

    .cpk-ml {
      font-family: "Plus Jakarta Sans", sans-serif;
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
      background: #f7f7f9;
    }

    /* ── Search ── */
    .cpk-ml__search {
      padding: 10px 12px;
      border-bottom: 1px solid #dbdbe5;
      flex-shrink: 0;
    }

    .cpk-ml__search-input {
      width: 100%;
      box-sizing: border-box;
      font-family: "Plus Jakarta Sans", sans-serif;
      font-size: 12px;
      padding: 7px 10px;
      border-radius: 6px;
      border: 1px solid #dbdbe5;
      background: #ffffff;
      color: #010507;
      outline: none;
      transition: border-color 0.15s;
    }

    .cpk-ml__search-input:focus {
      border-color: #bec2ff;
    }

    /* ── Kind filter ── */
    .cpk-ml__filter {
      display: flex;
      gap: 4px;
      padding: 8px 12px;
      border-bottom: 1px solid #dbdbe5;
      flex-shrink: 0;
      flex-wrap: wrap;
    }

    .cpk-ml__filter-seg {
      font-family: "Plus Jakarta Sans", sans-serif;
      font-size: 11px;
      font-weight: 500;
      padding: 3px 9px;
      border-radius: 5px;
      border: 1px solid #dbdbe5;
      background: #ffffff;
      color: #57575b;
      cursor: pointer;
      transition:
        background 0.1s,
        border-color 0.1s,
        color 0.1s;
      user-select: none;
    }

    .cpk-ml__filter-seg:hover {
      background: #f0f0f5;
    }

    .cpk-ml__filter-seg--active {
      background: #bec2ff1a;
      border-color: #bec2ff;
      color: #010507;
    }

    .cpk-ml__filter-count {
      font-family: "Spline Sans Mono", monospace;
      font-size: 9px;
      margin-left: 4px;
      color: #838389;
    }

    /* ── List ── */
    .cpk-ml__list {
      flex: 1;
      overflow-y: auto;
      padding: 8px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    /* ── Card ── */
    .cpk-ml__card {
      background: #ffffff;
      border: 1px solid #e9e9ef;
      border-radius: 8px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .cpk-ml__card-badges {
      display: flex;
      gap: 6px;
      align-items: center;
      flex-wrap: wrap;
    }

    /* Kind badge — color per kind */
    .cpk-ml__kind-badge {
      font-family: "Spline Sans Mono", monospace;
      font-size: 9px;
      padding: 1px 7px;
      border-radius: 4px;
      text-transform: uppercase;
      font-weight: 500;
      white-space: nowrap;
    }

    .cpk-ml__kind-badge--topical {
      background: #eee6fe;
      color: #57575b;
    }

    .cpk-ml__kind-badge--episodic {
      background: #e6f4fe;
      color: #2d5f80;
    }

    .cpk-ml__kind-badge--operational {
      background: #e6feee;
      color: #2d6645;
    }

    /* Scope badge */
    .cpk-ml__scope-badge {
      font-family: "Spline Sans Mono", monospace;
      font-size: 9px;
      padding: 1px 7px;
      border-radius: 4px;
      text-transform: uppercase;
      font-weight: 500;
      white-space: nowrap;
      background: #f0f0f5;
      color: #838389;
    }

    /* Content */
    .cpk-ml__content {
      font-size: 12px;
      color: #010507;
      line-height: 1.5;
      word-break: break-word;
    }

    /* Footer */
    .cpk-ml__footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-top: 2px;
    }

    .cpk-ml__footer-threads {
      font-size: 10px;
      color: #838389;
    }

    .cpk-ml__footer-id {
      font-family: "Spline Sans Mono", monospace;
      font-size: 9px;
      color: #c0c0c8;
    }

    /* ── Empty state ── */
    .cpk-ml__empty {
      padding: 32px 16px;
      text-align: center;
      color: #838389;
      font-size: 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }

    .cpk-ml__empty-icon {
      color: #c0c0c8;
    }
  `}get searchFiltered(){let e=this.search.trim().toLowerCase();return e?this.memories.filter(t=>t.content.toLowerCase().includes(e)):this.memories}get filtered(){let e=this.searchFiltered;return"all"===this.kind?e:e.filter(e=>e.kind===this.kind)}countForKind(e){return this.searchFiltered.filter(t=>t.kind===e).length}shortId(e){return e.length<=12?e:`${e.slice(0,4)}…${e.slice(-4)}`}renderKindBadge(e){return(0,l.dy)`<span class="cpk-ml__kind-badge cpk-ml__kind-badge--${e}"
      >${e}</span
    >`}renderEmpty(){let e=this.search.trim();return 0===this.memories.length?(0,l.dy)`
        <div class="cpk-ml__empty">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="cpk-ml__empty-icon"
          >
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          </svg>
          No memories yet — tell the agent a durable fact and watch it appear.
        </div>
      `:e?(0,l.dy)`
        <div class="cpk-ml__empty">
          No memories match &ldquo;${e}&rdquo;.
        </div>
      `:(0,l.dy)`
      <div class="cpk-ml__empty">No ${this.kind} memories yet.</div>
    `}render(){let e=this.filtered;return(0,l.dy)`
      <div class="cpk-ml">
        <!-- Search -->
        <div class="cpk-ml__search">
          <input
            type="text"
            placeholder="Search memories…"
            .value=${this.search}
            @input=${this.onSearchInput}
            class="cpk-ml__search-input"
          />
        </div>

        <!-- Kind filter -->
        <div class="cpk-ml__filter" @click=${this.onKindClick}>
          <button
            class="cpk-ml__filter-seg ${"all"===this.kind?"cpk-ml__filter-seg--active":""}"
            data-kind="all"
          >
            All<span class="cpk-ml__filter-count">${this.searchFiltered.length}</span>
          </button>
          ${["topical","episodic","operational"].map(e=>(0,l.dy)`
              <button
                class="cpk-ml__filter-seg ${this.kind===e?"cpk-ml__filter-seg--active":""}"
                data-kind="${e}"
              >
                ${e}<span class="cpk-ml__filter-count">${this.countForKind(e)}</span>
              </button>
            `)}
        </div>

        <!-- Memory list -->
        <div class="cpk-ml__list">
          ${e.map(e=>(0,l.dy)`
              <div class="cpk-ml__card">
                <div class="cpk-ml__card-badges">
                  ${this.renderKindBadge(e.kind)}
                  <span class="cpk-ml__scope-badge">${e.scope}</span>
                </div>
                <div class="cpk-ml__content">${e.content}</div>
                <div class="cpk-ml__footer">
                  <span class="cpk-ml__footer-threads"
                    >${e.sourceThreadIds.length} source thread${1===e.sourceThreadIds.length?"":"s"}</span
                  >
                  <span class="cpk-ml__footer-id">${this.shortId(e.id)}</span>
                </div>
              </div>
            `)}
          ${0===e.length?this.renderEmpty():l.Ld}
        </div>
      </div>
    `}},D=class extends R{};customElements.get("cpk-thread-list")||customElements.define("cpk-thread-list",z),customElements.get(f)||customElements.define(f,R),customElements.get("cpk-thread-details")||customElements.define("cpk-thread-details",D),customElements.get("cpk-memory-list")||customElements.define("cpk-memory-list",P);var L=class extends l.oi{constructor(...e){super(...e),this._core=null,this.coreSubscriber=null,this.coreUnsubscribe=null,this._memories=[],this._memoriesLoading=!1,this._memoriesError=null,this._memoriesAvailable=!0,this._memoriesRealtimeStatus="connecting",this._memoryUnsub=null,this._memorySubscribed=!1,this._memoryStoreUnsupported=!1,this.runtimeStatus=null,this.coreProperties={},this.lastCoreError=null,this.agentSubscriptions=new Map,this.agentEvents=new Map,this.agentMessages=new Map,this.liveMessageVersion=new Map,this.agentStates=new Map,this.flattenedEvents=[],this.eventCounter=0,this.contextStore={},this.pointerId=null,this.dragStart=null,this.dragOffset={x:0,y:0},this.isDragging=!1,this.pointerContext=null,this.isOpen=!1,this.draggedDuringInteraction=!1,this.ignoreNextButtonClick=!1,this.selectedMenu="ag-ui-events",this.selectedThreadId=null,this.threadListWidth=290,this.threadDividerResizing=!1,this.threadDividerPointerId=-1,this.threadDividerStartX=0,this.threadDividerStartWidth=0,this._threads=[],this._threadStoreSubscriptions=new Map,this._threadsByAgent=new Map,this._threadsErrorByAgent=new Map,this._ownedThreadStores=new Map,this.contextMenuOpen=!1,this.dockMode="floating",this.previousBodyMargins=null,this.transitionTimeoutId=null,this.bodyTransitionTimeoutIds=new Set,this.pendingSelectedContext=null,this.autoAttachCore=!0,this.attemptedAutoAttach=!1,this.cachedTools=[],this.toolSignature="",this.eventFilterText="",this.eventTypeFilter="all",this.evtColWidths=[100,80,150],this._evtColResize=null,this.announcementHtml=null,this.announcementTimestamp=null,this.announcementPreviewText=null,this.announcementCtaLabel=null,this.hasUnseenAnnouncement=!1,this.announcementLoaded=!1,this.announcementPromise=null,this.showAnnouncementPreview=!0,this.announcementExpanded=!1,this.viewedBannerTimestamps=new Set,this.pendingBannerViewed=null,this.clickedBannerIds=new Set,this.viewedThreadsTelemetryStates=new Set,this.viewedExampleThreadIds=new Set,this.selectedExampleThreadIds=new Set,this.viewedExampleTourSteps=new Set,this.exampleThreadProviders=new Map,this.exampleTourDismissed=!1,this.exampleTourActive=!1,this.exampleTourStep=0,this.exampleTourAutoShown=!1,this.threadsExampleOverviewVideoShouldLoad=!1,this.threadsExampleOverviewVideoReady=!1,this.threadsExampleOverviewVideoLoadTimer=null,this.threadsExampleOverviewVideoIdleCallbackId=null,this.contextState={button:{position:{x:16,y:16},size:{...v},anchor:{horizontal:"right",vertical:"top"},anchorOffset:{x:16,y:16}},window:{position:{x:16,y:16},size:{...y},anchor:{horizontal:"right",vertical:"top"},anchorOffset:{x:16,y:16}}},this.hasCustomPosition={button:!1,window:!1},this.resizePointerId=null,this.resizeStart=null,this.resizeInitialSize=null,this.isResizing=!1,this.customTabIcons={threads:'<svg class="h-3.5 w-3.5" width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.04167 15C8.29167 15 7.65972 14.7431 7.14583 14.2292C6.63194 13.7153 6.375 13.0972 6.375 12.375C6.375 11.3194 6.80208 10.3646 7.65625 9.51042C8.51042 8.65625 9.57639 8.125 10.8542 7.91667C10.8125 7.41667 10.6875 7.03819 10.4792 6.78125C10.2708 6.52431 9.98611 6.39583 9.625 6.39583C9.20833 6.39583 8.75694 6.56944 8.27083 6.91667C7.78472 7.26389 7.20833 7.83333 6.54167 8.625C5.45833 9.91667 4.66319 10.7569 4.15625 11.1458C3.64931 11.5347 3.10417 11.7292 2.52083 11.7292C1.8125 11.7292 1.21528 11.4653 0.729167 10.9375C0.243056 10.4097 0 9.77083 0 9.02083C0 8.27083 0.163194 7.50347 0.489583 6.71875C0.815972 5.93403 1.36806 4.99306 2.14583 3.89583C2.40972 3.53472 2.60417 3.22917 2.72917 2.97917C2.85417 2.72917 2.91667 2.52778 2.91667 2.375C2.91667 2.27778 2.89931 2.20486 2.86458 2.15625C2.82986 2.10764 2.77778 2.08333 2.70833 2.08333C2.56944 2.08333 2.39583 2.17014 2.1875 2.34375C1.97917 2.51736 1.73611 2.78472 1.45833 3.14583L0 1.66667C0.444444 1.125 0.895833 0.711806 1.35417 0.427083C1.8125 0.142361 2.26389 0 2.70833 0C3.34722 0 3.88889 0.222222 4.33333 0.666667C4.77778 1.11111 5 1.66667 5 2.33333C5 2.73611 4.89583 3.18056 4.6875 3.66667C4.47917 4.15278 4.13194 4.73611 3.64583 5.41667C3.11806 6.16667 2.72569 6.82639 2.46875 7.39583C2.21181 7.96528 2.08333 8.46528 2.08333 8.89583C2.08333 9.13194 2.12153 9.31597 2.19792 9.44792C2.27431 9.57986 2.38194 9.64583 2.52083 9.64583C2.65972 9.64583 2.78125 9.60764 2.88542 9.53125C2.98958 9.45486 3.18056 9.27083 3.45833 8.97917C3.63889 8.78472 3.85417 8.54514 4.10417 8.26042C4.35417 7.97569 4.65972 7.625 5.02083 7.20833C5.89583 6.16667 6.6875 5.42361 7.39583 4.97917C8.10417 4.53472 8.84722 4.3125 9.625 4.3125C10.5556 4.3125 11.3194 4.625 11.9167 5.25C12.5139 5.875 12.8542 6.72917 12.9375 7.8125H15V9.89583H12.9375C12.8264 11.4514 12.4201 12.691 11.7188 13.6146C11.0174 14.5382 10.125 15 9.04167 15ZM9.08333 12.9167C9.52778 12.9167 9.90278 12.6632 10.2083 12.1562C10.5139 11.6493 10.7222 10.9444 10.8333 10.0417C10.1944 10.1944 9.63889 10.4965 9.16667 10.9479C8.69444 11.3993 8.45833 11.8472 8.45833 12.2917C8.45833 12.4861 8.51389 12.6389 8.625 12.75C8.73611 12.8611 8.88889 12.9167 9.08333 12.9167Z" fill="currentColor"/></svg>'},this.handlePointerDown=e=>{if("floating"!==this.dockMode&&this.isOpen)return;let t=e.currentTarget,i=t?.dataset.dragContext==="window"?"window":"button",n=e.target;if("window"===i&&n?.closest("button"))return;this.pointerContext=i,this.measureContext(i),e.preventDefault(),this.pointerId=e.pointerId,this.dragStart={x:e.clientX,y:e.clientY};let s=this.contextState[i];this.dragOffset={x:e.clientX-s.position.x,y:e.clientY-s.position.y},this.isDragging=!1,this.draggedDuringInteraction=!1,this.ignoreNextButtonClick=!1,t?.setPointerCapture?.(this.pointerId)},this.handlePointerMove=e=>{if(this.pointerId!==e.pointerId||!this.dragStart||!this.pointerContext)return;let t=Math.hypot(e.clientX-this.dragStart.x,e.clientY-this.dragStart.y);if(!this.isDragging&&t<6)return;e.preventDefault(),this.setDragging(!0),this.draggedDuringInteraction=!0;let i={x:e.clientX-this.dragOffset.x,y:e.clientY-this.dragOffset.y},n=this.constrainToViewport(i,this.pointerContext);this.contextState[this.pointerContext].position=n,this.updateHostTransform(this.pointerContext)},this.handlePointerUp=e=>{if(this.pointerId!==e.pointerId)return;let t=e.currentTarget;t?.hasPointerCapture(this.pointerId)&&t.releasePointerCapture(this.pointerId);let i=this.pointerContext??this.activeContext;this.isDragging&&this.pointerContext?(e.preventDefault(),this.setDragging(!1),"window"===this.pointerContext?(this.updateAnchorFromPosition(this.pointerContext),this.hasCustomPosition.window=!0,this.applyAnchorPosition(this.pointerContext)):"button"===this.pointerContext&&(this.snapButtonToCorner(),this.hasCustomPosition.button=!0,this.draggedDuringInteraction&&(this.ignoreNextButtonClick=!0))):"button"!==i||this.isOpen||this.draggedDuringInteraction||this.openInspector(),this.resetPointerTracking()},this.handlePointerCancel=e=>{if(this.pointerId!==e.pointerId)return;let t=e.currentTarget;t?.hasPointerCapture(this.pointerId)&&t.releasePointerCapture(this.pointerId),this.resetPointerTracking()},this.handleButtonClick=e=>{if(this.isDragging){e.preventDefault();return}if(this.ignoreNextButtonClick){e.preventDefault(),this.ignoreNextButtonClick=!1;return}this.isOpen||(e.preventDefault(),this.openInspector())},this.handleClosePointerDown=e=>{e.stopPropagation(),e.preventDefault()},this.handleCloseClick=()=>{this.closeInspector()},this.handleResizePointerDown=e=>{e.stopPropagation(),e.preventDefault(),this.hasCustomPosition.window=!0,this.isResizing=!0,this.resizePointerId=e.pointerId,this.resizeStart={x:e.clientX,y:e.clientY},this.resizeInitialSize={...this.contextState.window.size},document.body&&"floating"!==this.dockMode&&(document.body.style.transition=""),e.currentTarget?.setPointerCapture?.(e.pointerId)},this.handleResizePointerMove=e=>{if(!this.isResizing||this.resizePointerId!==e.pointerId||!this.resizeStart||!this.resizeInitialSize)return;e.preventDefault();let t=e.clientX-this.resizeStart.x,i=e.clientY-this.resizeStart.y,n=this.contextState.window;"docked-left"===this.dockMode?(n.size=this.clampWindowSize({width:this.resizeInitialSize.width+t,height:n.size.height}),document.body&&(document.body.style.marginLeft=`${n.size.width}px`)):(n.size=this.clampWindowSize({width:this.resizeInitialSize.width+t,height:this.resizeInitialSize.height+i}),this.keepPositionWithinViewport("window"),this.updateAnchorFromPosition("window")),this.requestUpdate(),this.updateHostTransform("window")},this.handleResizePointerUp=e=>{if(this.resizePointerId!==e.pointerId)return;let t=e.currentTarget;t?.hasPointerCapture(this.resizePointerId)&&t.releasePointerCapture(this.resizePointerId),"floating"===this.dockMode&&(this.updateAnchorFromPosition("window"),this.applyAnchorPosition("window")),this.persistState(),this.resetResizeTracking()},this.handleResizePointerCancel=e=>{if(this.resizePointerId!==e.pointerId)return;let t=e.currentTarget;t?.hasPointerCapture(this.resizePointerId)&&t.releasePointerCapture(this.resizePointerId),"floating"===this.dockMode&&(this.updateAnchorFromPosition("window"),this.applyAnchorPosition("window")),this.persistState(),this.resetResizeTracking()},this.handleResize=()=>{this.measureContext("button"),this.applyAnchorPosition("button"),this.measureContext("window"),this.hasCustomPosition.window?this.applyAnchorPosition("window"):this.centerContext("window"),this.updateHostTransform()},this.contextOptions=[{key:"all-agents",label:"All Agents"}],this.selectedContext="all-agents",this.expandedRows=new Set,this.copiedEvents=new Set,this.expandedTools=new Set,this.expandedContextItems=new Set,this.copiedContextItems=new Set,this.handleTalkToEngineerClick=()=>{this.core?.telemetryDisabled||(0,d.x3)(this.getThreadsTelemetryProps({cta:"talk_to_engineer",cta_surface:"threads_header"},{includeUrlAttribution:!0}))},this.handleThreadsIntelligenceSignupClick=()=>{this.core?.telemetryDisabled||(0,d.GG)(this.getThreadsTelemetryProps({cta:"signup",cta_surface:"threads_locked"},{includeUrlAttribution:!0}))},this.handleThreadsTalkToEngineerClick=()=>{this.core?.telemetryDisabled||(0,d.VK)(this.getThreadsTelemetryProps({cta:"talk_to_engineer",cta_surface:"threads_locked"},{includeUrlAttribution:!0}))},this.handleThreadDividerPointerDown=e=>{this.threadDividerResizing=!0,this.threadDividerPointerId=e.pointerId,this.threadDividerStartX=e.clientX,this.threadDividerStartWidth=this.threadListWidth,e.currentTarget.setPointerCapture(e.pointerId),e.preventDefault()},this.handleThreadDividerPointerMove=e=>{if(!this.threadDividerResizing||this.threadDividerPointerId!==e.pointerId)return;let t=e.clientX-this.threadDividerStartX;this.threadListWidth=Math.max(180,Math.min(480,this.threadDividerStartWidth+t)),this.requestUpdate()},this.handleThreadDividerPointerUp=e=>{if(this.threadDividerPointerId!==e.pointerId)return;let t=e.currentTarget;t.hasPointerCapture(this.threadDividerPointerId)&&t.releasePointerCapture(this.threadDividerPointerId),this.threadDividerResizing=!1},this.handleThreadsExampleOverviewVideoLoaded=()=>{this.threadsExampleOverviewVideoReady=!0,this.requestUpdate()},this.handleClearEvents=()=>{"all-agents"===this.selectedContext?(this.agentEvents.clear(),this.flattenedEvents=[]):(this.agentEvents.delete(this.selectedContext),this.flattenedEvents=this.flattenedEvents.filter(e=>e.agentId!==this.selectedContext)),this.expandedRows.clear(),this.copiedEvents.clear(),this.requestUpdate()},this.handleGlobalPointerDown=e=>{this.contextMenuOpen&&!e.composedPath().some(e=>e instanceof HTMLElement&&e.dataset?.contextDropdownRoot==="true")&&(this.contextMenuOpen=!1,this.requestUpdate())},this.handleDismissAnnouncementPreview=e=>{e.stopPropagation(),this.handleDismissAnnouncement()},this.handleDismissAnnouncement=()=>{this.trackBannerClickedOnce({cta:"dismiss"}),this.markAnnouncementSeen()},this.copyResetTimeouts=new WeakMap,this.handleAnnouncementContentClick=e=>{let t=(e.target instanceof HTMLElement?e.target:null)?.closest(".announcement-code__copy");if(!(t instanceof HTMLButtonElement)){this.trackBannerClickedOnce({cta:"body"});return}e.preventDefault(),e.stopPropagation();let i=t.getAttribute("data-copy")??"",n=this.decodeBase64(i);n&&"undefined"!=typeof navigator&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(n).then(()=>{let e=this.copyResetTimeouts.get(t);void 0!==e&&window.clearTimeout(e),t.setAttribute("data-copied","true"),t.setAttribute("aria-label","Code copied"),t.textContent="Copied";let i=window.setTimeout(()=>{t.removeAttribute("data-copied"),t.setAttribute("aria-label","Copy code"),t.textContent="Copy",this.copyResetTimeouts.delete(t)},1500);this.copyResetTimeouts.set(t,i)},()=>{})}}static{this.properties={core:{attribute:!1},autoAttachCore:{type:Boolean,attribute:"auto-attach-core"}}}get core(){return this._core}set core(e){let t=this._core;t!==e&&(this.detachFromCore(),this._core=e??null,this.requestUpdate("core",t),this._core&&this.attachToCore(this._core))}get menuItems(){return[{key:"ag-ui-events",label:"AG-UI Events",icon:"Zap"},{key:"agents",label:"Agent",icon:"Bot"},...(this._core?.tools?.length??0)>0?[{key:"frontend-tools",label:"Frontend Tools",icon:"Hammer"}]:[],{key:"agent-context",label:"Context",icon:"FileText"},{key:"threads",label:"Threads",icon:"MessageSquare"},{key:"memories",label:"Learning",icon:"Brain"}]}getThreadServiceStatus(){return this._core&&this._core.threadEndpoints?this._core.threadEndpoints?.list===!1?"unavailable":"available":"unknown"}areThreadEndpointsAvailable(){return"unavailable"!==this.getThreadServiceStatus()}getActiveThreadsState(){let e="all-agents"===this.selectedContext?this._threads:this._threadsByAgent.get(this.selectedContext)??[];return{displayThreads:e,threadsErrorMessage:"all-agents"===this.selectedContext?this._threadsErrorByAgent.values().next().value?.message??null:this._threadsErrorByAgent.get(this.selectedContext)?.message??null}}getThreadsTelemetryProps(e={},t={}){let i=t.includeUrlAttribution&&!this.core?.telemetryDisabled?(0,d.Dq)():null,n=this.getThreadServiceStatus();return{posthog_distinct_id:i??void 0,intelligence_status:"available"===n?"intelligence_enabled":"unavailable"===n?"intelligence_not_enabled":"unknown",thread_service_status:n,license_status:this.core?.licenseStatus??void 0,runtime_mode:this.core?.runtimeMode??void 0,runtime_url_type:(0,d.ZZ)(this.core?.runtimeUrl),telemetry_disabled:this.core?.telemetryDisabled??!1,...e}}getMemoriesTelemetryProps(){return{posthog_distinct_id:(this.core?.telemetryDisabled?null:(0,d.Dq)())??void 0,memory_count:this._memories.length,available:this._memoriesAvailable}}getIntelligenceSignupUrl(){return this.appendRefParam("https://go.copilotkit.ai/intelligence-signup","cpk-inspector")}getThreadsIntelligenceSignupUrl(){return this.appendRefParam("https://dashboard.operations.copilotkit.ai/sign-in","cpk-inspector")}getTalkToEngineerUrl(){return this.appendRefParam(w,"cpk-inspector-threads")}getThreadsTalkToEngineerUrl(){return this.appendRefParam(w,"cpk-inspector-threads")}getThreadsDocsUrl(){return this.appendRefParam("https://docs.copilotkit.ai/threads","cpk-inspector-threads")}getSelfHostedIntelligenceUrl(){return this.appendRefParam("https://docs.copilotkit.ai/premium/self-hosting","cpk-inspector-threads")}subscribeToThreadStore(e,t){if(!this.areThreadEndpointsAvailable()||this._threadStoreSubscriptions.has(e))return;let i=t.select(g.$5).subscribe(t=>{this._threadsByAgent.set(e,t),this._threads=Array.from(this._threadsByAgent.values()).flat(),this.autoSelectLatestThread(),this.requestUpdate()}),n=t.select(g.R0).subscribe(t=>{t?this._threadsErrorByAgent.set(e,t):this._threadsErrorByAgent.delete(e),this.requestUpdate()});this._threadStoreSubscriptions.set(e,()=>{i.unsubscribe(),n.unsubscribe()});let s=t.getState();this._threadsByAgent.set(e,(0,g.$5)(s));let r=(0,g.R0)(s);r?this._threadsErrorByAgent.set(e,r):this._threadsErrorByAgent.delete(e),this._threads=Array.from(this._threadsByAgent.values()).flat(),this.autoSelectLatestThread()}autoSelectLatestThread(){0===this._threads.length||null!=this.selectedThreadId&&!this.isExampleThreadId(this.selectedThreadId)&&this._threads.some(e=>e.id===this.selectedThreadId)||(this.selectedThreadId=this._threads[0].id)}teardownThreadStoreSubscriptions(){for(let e of this._threadStoreSubscriptions.values())e();this._threadStoreSubscriptions.clear(),this._threadsByAgent.clear(),this._threadsErrorByAgent.clear(),this._threads=[]}ensureOwnedThreadStore(e){if(this._ownedThreadStores.has(e)||this.core?.getThreadStore(e))return;let t=this.core;if(!t?.runtimeUrl||!this.areThreadEndpointsAvailable())return;let i=(0,g.PB)({fetch:globalThis.fetch});i.start(),i.setContext({runtimeUrl:t.runtimeUrl,headers:{...t.headers},wsUrl:t.intelligence?.wsUrl,agentId:e}),this._ownedThreadStores.set(e,i),this.subscribeToThreadStore(e,i),t.registerThreadStore(e,i)}refreshOwnedThreadStore(e){let t=this._ownedThreadStores.get(e);t&&t.refresh()}updateOwnedThreadStoreHeaders(e){let t=this.core;if(t?.runtimeUrl)for(let[i,n]of this._ownedThreadStores)n.setContext({runtimeUrl:t.runtimeUrl,headers:{...e},wsUrl:t.intelligence?.wsUrl,agentId:i})}removeOwnedThreadStore(e){let t=this._ownedThreadStores.get(e);t&&(t.stop(),this.core?.unregisterThreadStore(e),this._ownedThreadStores.delete(e))}teardownOwnedThreadStores(){for(let[e,t]of this._ownedThreadStores)t.stop(),this.core?.unregisterThreadStore(e);this._ownedThreadStores.clear()}attachToCore(e){for(let[t,i]of(this.runtimeStatus=e.runtimeConnectionStatus,this.coreProperties=e.properties,this.lastCoreError=null,this.coreSubscriber={onRuntimeConnectionStatusChanged:({status:t})=>{if(this.runtimeStatus=t,"connected"===t){if(e.telemetryDisabled||((0,d.Ss)(),(0,d.oT)()),this.flushPendingBannerViewed(),this.areThreadEndpointsAvailable())for(let e of this._ownedThreadStores.keys())this.refreshOwnedThreadStore(e);else this.teardownOwnedThreadStores()}else this._threadsByAgent.clear(),this._threads=[];this.requestUpdate()},onPropertiesChanged:({properties:e})=>{this.coreProperties=e,this.requestUpdate()},onHeadersChanged:({headers:e})=>{this.updateOwnedThreadStoreHeaders(e),this.requestUpdate()},onError:({code:e,error:t})=>{this.lastCoreError={code:e,message:t.message},this.requestUpdate()},onAgentsChanged:({agents:e})=>{this.processAgentsChanged(e)},onAgentRunStarted:({agent:e})=>{e?.agentId&&this.subscribeToAgent(e)},onContextChanged:({context:e})=>{this.contextStore=this.normalizeContextStore(e),this.requestUpdate()},onThreadStoreRegistered:({agentId:e,store:t})=>{this.subscribeToThreadStore(e,t),this.requestUpdate()},onThreadStoreUnregistered:({agentId:e})=>{let t=this._threadStoreSubscriptions.get(e);t&&(t(),this._threadStoreSubscriptions.delete(e)),this._threadsByAgent.delete(e),this._threadsErrorByAgent.delete(e),this._threads=Array.from(this._threadsByAgent.values()).flat(),this.requestUpdate()}},this.coreUnsubscribe=e.subscribe(this.coreSubscriber).unsubscribe,this.processAgentsChanged(e.agents),"connected"===e.runtimeConnectionStatus&&(e.telemetryDisabled||((0,d.Ss)(),(0,d.oT)()),this.flushPendingBannerViewed()),Object.entries("function"==typeof e.getThreadStores?e.getThreadStores():{})))this.subscribeToThreadStore(t,i);e.context&&(this.contextStore=this.normalizeContextStore(e.context)),"memories"===this.selectedMenu&&this.ensureMemorySubscription()}ensureMemorySubscription(){if(this._memorySubscribed)return;let e=this._core;if(!e)return;if("function"!=typeof e.getMemoryStore){this._memoryStoreUnsupported=!0,this._memoriesAvailable=!1,this.requestUpdate();return}this._memorySubscribed=!0,this._memoryStoreUnsupported=!1;let t=e.getMemoryStore(),i=t.getState();this._memories=(0,g.WC)(i),this._memoriesLoading=(0,g.wr)(i),this._memoriesError=(0,g.n)(i),this._memoriesAvailable=(0,g.Eo)(i),this._memoriesRealtimeStatus=(0,g.QX)(i);let n=[t.select(g.WC).subscribe(e=>{this._memories=e,this.requestUpdate()}),t.select(g.wr).subscribe(e=>{this._memoriesLoading=e,this.requestUpdate()}),t.select(g.n).subscribe(e=>{this._memoriesError=e,this.requestUpdate()}),t.select(g.Eo).subscribe(e=>{this._memoriesAvailable=e,this.requestUpdate()}),t.select(g.QX).subscribe(e=>{this._memoriesRealtimeStatus=e,this.requestUpdate()})];this._memoryUnsub=()=>n.forEach(e=>e.unsubscribe()),this.requestUpdate()}detachFromCore(){this.coreUnsubscribe&&(this.coreUnsubscribe(),this.coreUnsubscribe=null),this._memoryUnsub?.(),this._memoryUnsub=null,this._memories=[],this._memoriesLoading=!1,this._memoriesError=null,this._memoriesAvailable=!0,this._memoriesRealtimeStatus="connecting",this._memorySubscribed=!1,this._memoryStoreUnsupported=!1,this.coreSubscriber=null,this.runtimeStatus=null,this.lastCoreError=null,this.coreProperties={},this.cachedTools=[],this.toolSignature="",this.teardownAgentSubscriptions(),this.teardownThreadStoreSubscriptions(),this.teardownOwnedThreadStores()}teardownAgentSubscriptions(){for(let e of this.agentSubscriptions.values())e();this.agentSubscriptions.clear(),this.agentEvents.clear(),this.agentMessages.clear(),this.agentStates.clear(),this.flattenedEvents=[],this.eventCounter=0}processAgentsChanged(e){let t=new Set;for(let i of Object.values(e))i?.agentId&&(t.add(i.agentId),this.subscribeToAgent(i),this.ensureOwnedThreadStore(i.agentId));for(let e of Array.from(this.agentSubscriptions.keys()))t.has(e)||(this.unsubscribeFromAgent(e),this.agentEvents.delete(e),this.agentMessages.delete(e),this.agentStates.delete(e));this.updateContextOptions(t),this.refreshToolsSnapshot(),this.requestUpdate()}refreshToolsSnapshot(){if(!this._core){this.cachedTools.length>0&&(this.cachedTools=[],this.toolSignature="",this.requestUpdate());return}let e=this.extractToolsFromAgents(),t=JSON.stringify(e.map(e=>({agentId:e.agentId,name:e.name,type:e.type,hasDescription:!!e.description,hasParameters:!!e.parameters})));t!==this.toolSignature&&(this.toolSignature=t,this.cachedTools=e,this.requestUpdate())}tryAutoAttachCore(){if(this.attemptedAutoAttach||this._core||!this.autoAttachCore||"undefined"==typeof window)return;this.attemptedAutoAttach=!0;let e=window,t=[e.__COPILOTKIT_CORE__,e.copilotkit?.core,e.copilotkitCore].find(e=>!!e&&"object"==typeof e);t&&(this.core=t)}subscribeToAgent(e){if(!e.agentId)return;let t=e.agentId;this.unsubscribeFromAgent(t);let{unsubscribe:i}=e.subscribe({onRunStartedEvent:({event:e})=>{this.recordAgentEvent(t,"RUN_STARTED",e)},onRunFinishedEvent:e=>{this.recordAgentEvent(t,"RUN_FINISHED",{event:e.event,result:"result"in e?e.result:void 0}),this.refreshOwnedThreadStore(t)},onRunErrorEvent:({event:e})=>{this.recordAgentEvent(t,"RUN_ERROR",e)},onTextMessageStartEvent:({event:e})=>{this.recordAgentEvent(t,"TEXT_MESSAGE_START",e)},onTextMessageContentEvent:({event:e,textMessageBuffer:i})=>{this.recordAgentEvent(t,"TEXT_MESSAGE_CONTENT",{event:e,textMessageBuffer:i})},onTextMessageEndEvent:({event:e,textMessageBuffer:i})=>{this.recordAgentEvent(t,"TEXT_MESSAGE_END",{event:e,textMessageBuffer:i})},onToolCallStartEvent:({event:e})=>{this.recordAgentEvent(t,"TOOL_CALL_START",e)},onToolCallArgsEvent:({event:e,toolCallBuffer:i,toolCallName:n,partialToolCallArgs:s})=>{this.recordAgentEvent(t,"TOOL_CALL_ARGS",{event:e,toolCallBuffer:i,toolCallName:n,partialToolCallArgs:s})},onToolCallEndEvent:({event:e,toolCallArgs:i,toolCallName:n})=>{this.recordAgentEvent(t,"TOOL_CALL_END",{event:e,toolCallArgs:i,toolCallName:n})},onToolCallResultEvent:({event:e})=>{this.recordAgentEvent(t,"TOOL_CALL_RESULT",e)},onStateSnapshotEvent:({event:i})=>{this.recordAgentEvent(t,"STATE_SNAPSHOT",i),this.syncAgentState(e)},onStateDeltaEvent:({event:i})=>{this.recordAgentEvent(t,"STATE_DELTA",i),this.syncAgentState(e)},onMessagesSnapshotEvent:({event:i})=>{this.recordAgentEvent(t,"MESSAGES_SNAPSHOT",i),this.syncAgentMessages(e)},onMessagesChanged:()=>{this.syncAgentMessages(e)},onStateChanged:()=>{this.syncAgentState(e)},onRawEvent:({event:e})=>{this.recordAgentEvent(t,"RAW_EVENT",e)},onCustomEvent:({event:e})=>{this.recordAgentEvent(t,"CUSTOM_EVENT",e)},onReasoningStartEvent:({event:e})=>{this.recordAgentEvent(t,"REASONING_START",e)},onReasoningMessageStartEvent:({event:e})=>{this.recordAgentEvent(t,"REASONING_MESSAGE_START",e)},onReasoningMessageContentEvent:({event:e,reasoningMessageBuffer:i})=>{this.recordAgentEvent(t,"REASONING_MESSAGE_CONTENT",{event:e,reasoningMessageBuffer:i})},onReasoningMessageEndEvent:({event:e,reasoningMessageBuffer:i})=>{this.recordAgentEvent(t,"REASONING_MESSAGE_END",{event:e,reasoningMessageBuffer:i})},onReasoningEndEvent:({event:e})=>{this.recordAgentEvent(t,"REASONING_END",e)},onReasoningEncryptedValueEvent:({event:e})=>{this.recordAgentEvent(t,"REASONING_ENCRYPTED_VALUE",e)},onActivitySnapshotEvent:({event:i})=>{this.recordAgentEvent(t,"ACTIVITY_SNAPSHOT",i),this.syncAgentMessages(e)},onActivityDeltaEvent:({event:i})=>{this.recordAgentEvent(t,"ACTIVITY_DELTA",i),this.syncAgentMessages(e)}});this.agentSubscriptions.set(t,i),this.syncAgentMessages(e),this.syncAgentState(e),this.agentEvents.has(t)||this.agentEvents.set(t,[])}unsubscribeFromAgent(e){let t=this.agentSubscriptions.get(e);t&&(t(),this.agentSubscriptions.delete(e))}mapMessagesToConversation(e){return e?e.filter(e=>"user"===e.role||"assistant"===e.role||"activity"===e.role).map((e,t)=>({id:e.id??`msg-${t}`,type:"user"===e.role?"user":"activity"===e.role?"generative-ui":"assistant",content:"activity"===e.role?e.activityType??"unknown":e.contentText,createdAt:""})):null}recordAgentEvent(e,t,i){let n=`${e}:${++this.eventCounter}`,s=this.normalizeEventPayload(t,i),r={id:n,agentId:e,type:t,timestamp:Date.now(),payload:s},a=[r,...this.agentEvents.get(e)??[]].slice(0,200);this.agentEvents.set(e,a),this.flattenedEvents=[r,...this.flattenedEvents].slice(0,500),this.refreshToolsSnapshot(),this.requestUpdate()}syncAgentMessages(e){if(e?.agentId)try{let t=this.normalizeAgentMessages(e.messages);t?this.agentMessages.set(e.agentId,t):this.agentMessages.delete(e.agentId);let i=e.threadId;i&&this.liveMessageVersion.set(i,(this.liveMessageVersion.get(i)??0)+1),this.requestUpdate()}catch(t){console.error(`[CopilotKit Inspector] Failed to sync messages for agent "${e.agentId}":`,t)}}syncAgentState(e){if(e?.agentId)try{let t=e.state;null==t?this.agentStates.delete(e.agentId):this.agentStates.set(e.agentId,this.sanitizeForLogging(t)),this.requestUpdate()}catch(t){console.error(`[CopilotKit Inspector] Failed to sync state for agent "${e.agentId}":`,t)}}updateContextOptions(e){let t=[{key:"all-agents",label:"All Agents"},...Array.from(e).sort((e,t)=>e.localeCompare(t)).map(e=>({key:e,label:e}))];(this.contextOptions.length!==t.length||this.contextOptions.some((e,i)=>e.key!==t[i]?.key))&&(this.contextOptions=t);let i=this.pendingSelectedContext;if(i&&(("all-agents"===i||e.has(i))&&("all-agents"===i||1===e.size)?(this.selectedContext!==i&&(this.selectedContext=i,this.expandedRows.clear()),this.pendingSelectedContext=null):e.size>0&&("all-agents"!==this.selectedContext&&(this.selectedContext="all-agents",this.expandedRows.clear()),this.pendingSelectedContext=null)),!t.some(e=>e.key===this.selectedContext)&&null===this.pendingSelectedContext){let t="all-agents";1===e.size&&(t=Array.from(e)[0]),this.selectedContext!==t&&(this.selectedContext=t,this.expandedRows.clear(),this.persistState())}}getEventsForSelectedContext(){return"all-agents"===this.selectedContext?this.flattenedEvents:this.agentEvents.get(this.selectedContext)??[]}filterEvents(e){let t=this.eventFilterText.trim().toLowerCase();return e.filter(e=>{if("all"!==this.eventTypeFilter&&e.type!==this.eventTypeFilter)return!1;if(!t)return!0;let i=this.stringifyPayload(e.payload,!1).toLowerCase();return e.type.toLowerCase().includes(t)||e.agentId.toLowerCase().includes(t)||i.includes(t)})}getLatestStateForAgent(e){if(this.agentStates.has(e)){let t=this.agentStates.get(e);return void 0===t?null:t}let t=(this.agentEvents.get(e)??[]).find(e=>"STATE_SNAPSHOT"===e.type);return t?t.payload:null}getLatestMessagesForAgent(e){return this.agentMessages.get(e)??null}getAgentStatus(e){let t=this.agentEvents.get(e)??[];if(0===t.length)return"idle";let i=t.find(e=>"RUN_STARTED"===e.type||"RUN_FINISHED"===e.type||"RUN_ERROR"===e.type);return i?"RUN_ERROR"===i.type?"error":"RUN_STARTED"===i.type?t.find(e=>"RUN_FINISHED"===e.type&&e.timestamp>i.timestamp)?"idle":"running":"idle":"idle"}getAgentStats(e){let t=this.agentEvents.get(e)??[],i=this.agentMessages.get(e),n=i?i.reduce((e,t)=>e+(t.toolCalls?.length??0),0):t.filter(e=>"TOOL_CALL_END"===e.type).length,s=i?.length??0;return{totalEvents:t.length,lastActivity:t[0]?.timestamp??null,messages:s,toolCalls:n,errors:t.filter(e=>"RUN_ERROR"===e.type).length}}renderToolCallDetails(e){return Array.isArray(e)&&0!==e.length?(0,l.dy)`
      <div class="mt-2 space-y-2">
        ${e.map((e,t)=>{let i=e.function?.name??e.toolName??"Unknown function",n="string"==typeof e?.id?e.id:`tool-call-${t+1}`,s=this.formatToolCallArguments(e.function?.arguments);return(0,l.dy)`
            <div
              class="rounded-md border border-gray-200 bg-gray-50 p-3 text-xs text-gray-700"
            >
              <div
                class="flex flex-wrap items-center justify-between gap-1 font-medium text-gray-900"
              >
                <span>${i}</span>
                <span class="text-[10px] text-gray-500">ID: ${n}</span>
              </div>
              ${s?(0,l.dy)`<pre
                    class="mt-2 overflow-auto rounded bg-white p-2 text-[11px] leading-relaxed text-gray-800"
                  >
${s}</pre
                  >`:l.Ld}
            </div>
          `})}
      </div>
    `:l.Ld}formatToolCallArguments(e){if(null==e||""===e)return null;if("string"==typeof e)try{let t=JSON.parse(e);return JSON.stringify(t,null,2)}catch{return e}if("object"==typeof e)try{return JSON.stringify(e,null,2)}catch{}return String(e)}hasRenderableState(e){if(null==e)return!1;if(Array.isArray(e))return e.length>0;if("object"==typeof e)return Object.keys(e).length>0;if("string"==typeof e){let t=e.trim();return t.length>0&&"{}"!==t}return!0}formatStateForDisplay(e){if(null==e)return"";if("string"==typeof e){let t=e.trim();if(0===t.length)return"";try{let e=JSON.parse(t);return JSON.stringify(e,null,2)}catch{return e}}if("object"==typeof e)try{return JSON.stringify(e,null,2)}catch{}return String(e)}getEventBadgeClasses(e){let t="font-mono text-[10px] font-medium inline-flex items-center rounded-sm px-1.5 py-0.5 border";return"RUN_ERROR"===e?`${t} bg-rose-50 text-rose-700 border-rose-200`:e.startsWith("RUN_")?`${t} bg-blue-50 text-blue-700 border-blue-200`:e.startsWith("TEXT_MESSAGE")?`${t} bg-emerald-50 text-emerald-700 border-emerald-200`:e.startsWith("TOOL_CALL")?`${t} bg-amber-50 text-amber-700 border-amber-200`:e.startsWith("REASONING")?`${t} bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200`:e.startsWith("STATE")?`${t} bg-violet-50 text-violet-700 border-violet-200`:e.startsWith("MESSAGES")?`${t} bg-sky-50 text-sky-700 border-sky-200`:`${t} bg-gray-100 text-gray-600 border-gray-200`}stringifyPayload(e,t){try{if(void 0===e)return"undefined";if("string"==typeof e)return e;return JSON.stringify(e,null,t?2:0)??""}catch(t){return console.warn("Failed to stringify inspector payload",t),String(e)}}extractEventFromPayload(e){return e&&"object"==typeof e&&"event"in e?e.event:e}async copyToClipboard(e,t){try{await navigator.clipboard.writeText(e),this.copiedEvents.add(t),this.requestUpdate(),setTimeout(()=>{this.copiedEvents.delete(t),this.requestUpdate()},2e3)}catch(e){console.error("Failed to copy to clipboard:",e)}}static{this.styles=[(0,l.$m)(n.Z),(0,l.iv)`
      :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 2147483646;
        display: block;
        will-change: transform;
        font-family: "Plus Jakarta Sans", system-ui, sans-serif;
      }

      :host([data-transitioning="true"]) {
        transition: transform 300ms ease;
      }

      .console-button-wrapper {
        position: relative;
        display: inline-flex;
      }

      .console-button {
        transition:
          transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1),
          opacity 160ms ease;
      }

      .console-button[data-dragging="true"] {
        transition: opacity 160ms ease;
      }

      .inspector-window[data-transitioning="true"] {
        transition:
          width 300ms ease,
          height 300ms ease;
      }

      .inspector-window[data-docked="true"] {
        border-radius: 0 !important;
        box-shadow: none !important;
      }

      .resize-handle {
        touch-action: none;
        user-select: none;
      }

      .dock-resize-handle {
        position: absolute;
        top: 0;
        right: 0;
        width: 10px;
        height: 100%;
        cursor: ew-resize;
        touch-action: none;
        z-index: 50;
        background: transparent;
      }

      .tooltip-target {
        position: relative;
      }

      .tooltip-target::after {
        content: attr(data-tooltip);
        position: absolute;
        top: calc(100% + 6px);
        left: 50%;
        transform: translateX(-50%) translateY(-4px);
        white-space: nowrap;
        background: rgba(1, 5, 7, 0.95);
        color: white;
        padding: 4px 8px;
        border-radius: 6px;
        font-size: 10px;
        font-family: "Plus Jakarta Sans", system-ui, sans-serif;
        line-height: 1.2;
        box-shadow: 0 4px 10px rgba(1, 5, 7, 0.18);
        opacity: 0;
        pointer-events: none;
        transition:
          opacity 120ms ease,
          transform 120ms ease;
        z-index: 4000;
      }

      .tooltip-target:hover::after {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }

      .announcement-preview {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        min-width: 300px;
        max-width: 300px;
        background: white;
        color: #010507;
        font-size: 13px;
        font-family: "Plus Jakarta Sans", system-ui, sans-serif;
        line-height: 1.4;
        border-radius: 12px;
        box-shadow: 0 12px 28px rgba(1, 5, 7, 0.12);
        padding: 10px 12px;
        display: inline-flex;
        align-items: flex-start;
        gap: 8px;
        z-index: 4500;
        animation: fade-slide-in 160ms ease;
        border: 1px solid rgba(219, 219, 229, 0.4);
        white-space: normal;
        word-break: break-word;
        text-align: left;
      }

      .announcement-preview[data-side="left"] {
        right: 100%;
        margin-right: 10px;
      }

      .announcement-preview[data-side="right"] {
        left: 100%;
        margin-left: 10px;
      }

      .announcement-preview__arrow {
        position: absolute;
        width: 10px;
        height: 10px;
        background: white;
        border: 1px solid rgba(219, 219, 229, 0.4);
        transform: rotate(45deg);
        top: 50%;
        margin-top: -5px;
        z-index: -1;
      }

      .announcement-preview[data-side="left"] .announcement-preview__arrow {
        right: -5px;
        box-shadow: 6px -6px 10px rgba(1, 5, 7, 0.08);
      }

      .announcement-preview[data-side="right"] .announcement-preview__arrow {
        left: -5px;
        box-shadow: -6px 6px 10px rgba(1, 5, 7, 0.08);
      }

      .announcement-preview__dismiss {
        flex: none;
        margin-top: -1px;
        width: 20px;
        height: 20px;
        padding: 0;
        appearance: none;
        background: none;
        border: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        color: #838389;
        cursor: pointer;
        transition:
          background 120ms ease,
          color 120ms ease;
      }

      .announcement-preview__dismiss:hover {
        background: rgba(0, 0, 0, 0.06);
        color: #010507;
      }

      .announcement-preview__dismiss:focus-visible {
        outline: 2px solid #bec2ff;
        outline-offset: 1px;
      }

      .announcement-dismiss {
        background: none;
        border: none;
        cursor: pointer;
        color: #838389;
        width: 28px;
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        padding: 0;
        transition:
          background 120ms ease,
          color 120ms ease;
      }

      .announcement-dismiss:hover {
        background: rgba(0, 0, 0, 0.06);
        color: #010507;
      }

      /* ── Agent tab section cards ─────────────────────────────────────── */
      .cpk-section-card {
        border-radius: 8px;
        background: #ffffff;
        overflow: hidden;
      }

      /* ── Agent icon bubble ───────────────────────────────────────────── */
      .cpk-agent-icon {
        background-color: #f0f0f4 !important;
        color: #57575b !important;
      }

      /* ── Agent stat cards ────────────────────────────────────────────── */
      .cpk-stat-card {
        background-color: #ffffff !important;
        border: 1px solid #dbdbe5 !important;
      }
      button.cpk-stat-card:hover {
        background-color: #f7f7f9 !important;
      }

      /* ── Circle chevron (Frontend Tools + Context) ──────────────────── */
      .cpk-chevron-circle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background-color: #f0f0f4;
        color: #838389;
        flex-shrink: 0;
        transition: transform 0.2s;
      }
      .cpk-chevron-circle svg {
        width: 14px !important;
        height: 14px !important;
      }
      .cpk-chevron-circle--open {
        transform: rotate(180deg);
      }

      /* ── Inline copy button ─────────────────────────────────────────── */
      .cpk-copy-btn {
        font-size: 10px;
        font-weight: 500;
        color: #57575b;
        background: #ffffff;
        border: 1px solid #dbdbe5;
        cursor: pointer;
        padding: 2px 8px;
        border-radius: 4px;
        flex-shrink: 0;
        transition:
          background-color 0.15s,
          border-color 0.15s;
      }
      .cpk-copy-btn:hover {
        background-color: #f0f0f4;
        border-color: #afafb7;
      }

      .cpk-section-header {
        background: #e8edf5;
        border-bottom: 1px solid rgba(0, 0, 0, 0.08);
        padding: 10px 16px;
      }
      .cpk-section-header h4 {
        font-size: 11px;
        font-weight: 600;
        color: #181c1f;
        margin: 0;
      }

      /* Inputs/selects inside the lavender header need an explicit white bg */
      .cpk-section-header input,
      .cpk-section-header select {
        background-color: #ffffff !important;
        box-shadow: none !important;
      }
      .cpk-section-header select {
        padding-right: 24px !important;
      }
      /* Events table column headers */
      table thead th {
        font-weight: 600 !important;
      }

      .announcement-content {
        color: #1f2230;
        font-size: 13px;
        font-family: "Plus Jakarta Sans", system-ui, sans-serif;
        line-height: 1.55;
      }

      .announcement-content h1,
      .announcement-content h2,
      .announcement-content h3 {
        color: #010507;
        font-weight: 700;
        line-height: 1.3;
        margin: 0.9rem 0 0.4rem;
      }
      .announcement-content > h1:first-child,
      .announcement-content > h2:first-child,
      .announcement-content > h3:first-child {
        margin-top: 0;
      }

      .announcement-content h1 {
        font-size: 1.15rem;
        letter-spacing: -0.01em;
      }
      .announcement-content h2 {
        font-size: 1rem;
      }
      .announcement-content h3 {
        font-size: 0.9rem;
        text-transform: none;
      }

      .announcement-content p {
        margin: 0.45rem 0;
      }

      .announcement-content strong {
        color: #010507;
        font-weight: 700;
      }

      .announcement-content ul {
        list-style: disc;
        padding-left: 1.25rem;
        margin: 0.45rem 0;
      }

      .announcement-content ol {
        list-style: decimal;
        padding-left: 1.25rem;
        margin: 0.45rem 0;
      }

      .announcement-content li + li {
        margin-top: 0.15rem;
      }

      .announcement-content a {
        color: #757cf2;
        text-decoration: underline;
      }

      .announcement-content :not(pre) > code {
        background: #f3f3f7;
        border: 1px solid #e4e4ec;
        border-radius: 4px;
        padding: 1px 5px;
        font-size: 0.85em;
        color: #4a3a8a;
      }

      .announcement-code {
        position: relative;
        margin: 0.6rem 0;
      }

      .announcement-code pre {
        background: #0f1117;
        color: #e6e8f2;
        border-radius: 8px;
        padding: 10px 12px;
        overflow-x: auto;
        font-size: 12px;
        line-height: 1.5;
        white-space: pre;
      }

      .announcement-code pre code::after {
        content: "";
        display: inline-block;
        width: 80px;
      }

      .announcement-code__copy-shield {
        position: absolute;
        top: 4px;
        right: 4px;
        padding: 4px 4px 4px 24px;
        border-top-right-radius: 8px;
        background: linear-gradient(
          to right,
          rgba(15, 17, 23, 0) 0%,
          rgba(15, 17, 23, 0.95) 40%,
          #0f1117 100%
        );
        pointer-events: none;
      }

      .announcement-code pre code {
        background: transparent;
        border: none;
        padding: 0;
        color: inherit;
        font-size: inherit;
      }

      .announcement-code pre::-webkit-scrollbar {
        height: 6px;
      }
      .announcement-code pre::-webkit-scrollbar-track {
        background: transparent;
      }
      .announcement-code pre::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.2);
        border-radius: 3px;
      }

      .announcement-code__copy {
        position: relative;
        pointer-events: auto;
        padding: 3px 8px;
        font-family: "Plus Jakarta Sans", system-ui, sans-serif;
        font-size: 11px;
        font-weight: 600;
        color: #e6e8f2;
        background: #1f222d;
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 5px;
        cursor: pointer;
        transition:
          background 0.12s ease,
          color 0.12s ease;
      }
      .announcement-code__copy:hover {
        background: #2a2e3c;
      }
      .announcement-code__copy[data-copied="true"] {
        background: #eee6fe;
        color: #6430ab;
        border-color: transparent;
      }

      .announcement-body {
        position: relative;
        overflow: hidden;
        transition: max-height 0.25s ease;
      }
      .announcement-body--collapsed {
        max-height: 72px;
      }
      .announcement-body--expanded {
        max-height: 2000px;
      }
      .announcement-fade {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 48px;
        background: linear-gradient(to bottom, transparent, #ffffff);
        pointer-events: none;
      }
      .announcement-toggle {
        display: block;
        width: 100%;
        margin-top: 6px;
        padding: 0;
        background: none;
        border: none;
        font-family: "Plus Jakarta Sans", system-ui, sans-serif;
        font-size: 12px;
        font-weight: 500;
        color: #757cf2;
        cursor: pointer;
        text-align: center;
      }
      .announcement-toggle:hover {
        color: #6430ab;
      }

      /* ── Brand typography ────────────────────────────────────────── */
      /* Override Tailwind font-mono stack → Spline Sans Mono */
      .font-mono,
      pre,
      code {
        font-family: "Spline Sans Mono", ui-monospace, "Cascadia Code", monospace;
      }

      /* ── Floating button ─────────────────────────────────────────── */
      .console-button {
        background-color: rgba(1, 5, 7, 0.95) !important;
        border-color: rgba(190, 194, 255, 0.25) !important;
        box-shadow:
          0 0 0 1px rgba(190, 194, 255, 0.15),
          0 4px 14px rgba(1, 5, 7, 0.28) !important;
      }
      .console-button:hover {
        background-color: rgba(1, 5, 7, 1) !important;
        border-color: rgba(190, 194, 255, 0.45) !important;
      }
      .console-button:focus-visible {
        outline-color: #bec2ff !important;
      }

      /* ── Inspector window ────────────────────────────────────────── */
      .inspector-window {
        border-color: #dbdbe5 !important;
        box-shadow:
          0 8px 32px rgba(1, 5, 7, 0.1),
          0 2px 8px rgba(1, 5, 7, 0.06) !important;
      }

      /* ── Header drag area ────────────────────────────────────────── */
      .drag-handle {
        border-bottom-color: #dbdbe5 !important;
        /* Subtle pale lavender gradient — brand "light, spacious" surface */
        background: linear-gradient(180deg, #f4f4fd 0%, #ffffff 100%) !important;
      }

      /* Tab strip row: soft off-white, separated from content */
      .drag-handle > div:last-child {
        border-top-color: #e2e2ea !important;
        background-color: #fafafc !important;
      }

      /* ── Tab buttons ─────────────────────────────────────────────── */
      /*
       * Named classes owned by this component — no Tailwind conflict.
       * Active: brand surface/surfaceContainerActive (lilac tint) +
       *         border/borderActionEnabled underline.
       * Dark fill is for primary action buttons only, not nav tabs.
       */
      .cpk-tab-active {
        background-color: rgba(190, 194, 255, 0.18);
        color: #010507;
        font-weight: 600;
      }
      .cpk-tab-icon {
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
      }
      .cpk-tab-active .cpk-tab-icon {
        color: #757cf2;
      }
      .cpk-tab-inactive {
        background-color: transparent;
        color: #2b2b2b;
      }
      .cpk-tab-inactive .cpk-tab-icon {
        color: #838389;
      }
      .cpk-tab-inactive:hover {
        background-color: rgba(190, 194, 255, 0.08);
        color: #010507;
        cursor: pointer;
      }
      .cpk-tab-active {
        cursor: pointer;
      }
      .cpk-threads-overview-video-frame {
        position: relative;
        display: block;
        width: 100%;
        max-width: 440px;
        aspect-ratio: 16 / 9;
        margin: 0 0 14px;
        overflow: hidden;
        border: 1px solid #dbdbe5;
        border-radius: 8px;
        background:
          linear-gradient(
            135deg,
            rgba(190, 194, 255, 0.18),
            rgba(133, 236, 206, 0.12)
          ),
          #ffffff;
        box-shadow: 0 8px 20px rgba(1, 5, 7, 0.08);
      }
      .cpk-threads-overview-video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0;
        transition: opacity 220ms ease;
      }
      .cpk-threads-overview-video[data-ready="true"] {
        opacity: 1;
      }

      /* ── Header control buttons (dock, close) — first row only ───── */
      .drag-handle > div:first-child button {
        color: #838389 !important;
      }
      .drag-handle > div:first-child button:hover {
        background-color: #f0f0f4 !important;
        color: #57575b !important;
      }
      .drag-handle > div:first-child button:focus-visible {
        outline-color: #bec2ff !important;
      }

      /* ── Agent/context dropdown ──────────────────────────────────── */
      [data-context-dropdown-root="true"] > button {
        border-color: #dbdbe5 !important;
        color: #010507 !important;
      }
      [data-context-dropdown-root="true"] > button:hover {
        border-color: #bec2ff !important;
        background-color: #f7f7f9 !important;
      }
      [data-context-dropdown-root="true"] > button > span:last-child {
        color: #838389 !important;
      }
      [data-context-dropdown-root="true"] > div {
        border-color: #dbdbe5 !important;
        box-shadow: 0 4px 12px rgba(1, 5, 7, 0.08) !important;
      }
      [data-context-dropdown-root="true"] > div button:hover,
      [data-context-dropdown-root="true"] > div button:focus {
        background-color: #f7f7f9 !important;
      }

      /* ── Status bar (bottom chrome) ──────────────────────────────── */
      .inspector-window > div > div:last-child {
        border-top-color: #dbdbe5 !important;
        background-color: #f7f7f9 !important;
      }

      /* ── Resize handle ───────────────────────────────────────────── */
      .resize-handle {
        color: #838389 !important;
      }
      .resize-handle:hover {
        color: #57575b !important;
      }

      /* ── AG-UI Events tab ────────────────────────────────────────── */
      /* Row hover: replace blue tint with brand lilac */
      tr:hover td {
        background-color: rgba(190, 194, 255, 0.08) !important;
      }
      /* Reset/dark action button */
      button[class*="bg-gray-900"] {
        background-color: #010507 !important;
      }
      button[class*="bg-gray-800"] {
        background-color: #2b2b2b !important;
      }
      /* Copy "copied" state: generic green → brand mint */
      button[class*="bg-green-100"] {
        background-color: rgba(133, 236, 206, 0.2) !important;
        color: #189370 !important;
      }

      /* ── Agents tab ──────────────────────────────────────────────── */
      /* Agent icon bubble: blue → lilac */
      span[class*="bg-blue-100"]:not([class*="text-blue-800"]) {
        background-color: rgba(190, 194, 255, 0.15) !important;
      }
      span[class*="text-blue-600"] {
        color: #757cf2 !important;
      }
      /* Running badge: emerald → mint */
      span[class*="bg-emerald-50"] {
        background-color: rgba(133, 236, 206, 0.15) !important;
      }
      span[class*="text-emerald-700"] {
        color: #189370 !important;
      }
      /* Running status dot */
      span[class*="bg-emerald-500"] {
        background-color: #85ecce !important;
      }
      /* Idle dot */
      span[class*="bg-gray-400"] {
        background-color: #afafb7 !important;
      }
      /* User role badge (blue → lilac) */
      span[class*="bg-blue-100"][class*="text-blue-800"] {
        background-color: rgba(190, 194, 255, 0.22) !important;
        border: 1px solid rgba(190, 194, 255, 0.45) !important;
        color: #57575b !important;
      }
      /* Assistant role badge (green → mint) */
      span[class*="bg-green-100"][class*="text-green-800"] {
        background-color: rgba(133, 236, 206, 0.18) !important;
        border: 1px solid rgba(133, 236, 206, 0.4) !important;
        color: #189370 !important;
      }
      /* Tool role badge (amber → orange brand) */
      span[class*="bg-amber-100"][class*="text-amber-800"] {
        background-color: rgba(255, 172, 77, 0.15) !important;
        color: #57575b !important;
      }

      /* ── Frontend Tools tab ──────────────────────────────────────── */
      /* Handler badge (blue → lilac) */
      span[class*="bg-blue-50"][class*="text-blue-700"] {
        background-color: rgba(190, 194, 255, 0.12) !important;
        border-color: rgba(190, 194, 255, 0.3) !important;
        color: #010507 !important;
      }
      /* Renderer badge (purple → lilac-adjacent) */
      span[class*="bg-purple-50"][class*="text-purple-700"] {
        background-color: rgba(190, 194, 255, 0.12) !important;
        border-color: rgba(190, 194, 255, 0.3) !important;
        color: #57575b !important;
      }
      /* Required badge (rose → brand red) */
      span[class*="bg-rose-50"][class*="text-rose-700"] {
        background-color: rgba(250, 95, 103, 0.1) !important;
        border-color: rgba(250, 95, 103, 0.25) !important;
        color: #fa5f67 !important;
      }
      /* Code/default value blocks */
      code[class*="bg-gray-100"],
      span[class*="bg-gray-100"] {
        background-color: #f0f0f4 !important;
      }

      /* ── Connected status bar: match threads header mint (#5BE4BB) ──── */
      /* Outer strip bg + top border + text when connected badge is present */
      .inspector-window
        > div
        > div:last-child
        > div:last-child:has(div[class*="bg-emerald-50"]) {
        background-color: rgba(91, 228, 187, 0.08) !important;
        border-top-color: rgba(91, 228, 187, 0.3) !important;
        color: #189370 !important;
      }
      /* Inner badge — slightly more opaque on the mint bg */
      div[class*="bg-emerald-50"][class*="border-emerald-200"] {
        background-color: rgba(91, 228, 187, 0.12) !important;
        border-color: rgba(91, 228, 187, 0.4) !important;
        color: #189370 !important;
      }
      /* Icon bubble inside connected badge → mint tint */
      div[class*="bg-emerald-50"] span[class*="bg-white"] {
        background-color: rgba(91, 228, 187, 0.3) !important;
      }

      /* ── Announcement panel ──────────────────────────────────────── */
      div[class*="border-slate-200"][class*="bg-white"] {
        border-color: #dbdbe5 !important;
      }
      /* Announcement icon bubble: black → brand light lavender + lilac icon */
      span[class*="bg-slate-900"],
      div[class*="bg-slate-900"] {
        background-color: #eee6fe !important;
        color: #757cf2 !important;
      }
      span[class*="text-slate-800"],
      div[class*="text-slate-800"] {
        color: #010507 !important;
      }
    `]}connectedCallback(){super.connectedCallback(),"undefined"!=typeof window&&(this.ensureBrandFonts(),window.addEventListener("resize",this.handleResize),window.addEventListener("pointerdown",this.handleGlobalPointerDown),this.hydrateStateFromStorageEarly(),this.exampleTourDismissed=this.readThreadsExampleTourDismissed(),this.tryAutoAttachCore(),this.ensureAnnouncementLoading())}ensureBrandFonts(){let e="cpk-inspector-brand-fonts";if(document.getElementById(e))return;let t=document.createElement("link");t.id=e,t.rel="stylesheet",t.href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600&family=Spline+Sans+Mono:wght@600&display=swap",document.head.appendChild(t)}disconnectedCallback(){for(let e of(super.disconnectedCallback(),"undefined"!=typeof window&&(window.removeEventListener("resize",this.handleResize),window.removeEventListener("pointerdown",this.handleGlobalPointerDown)),this.bodyTransitionTimeoutIds))clearTimeout(e);this.bodyTransitionTimeoutIds.clear(),null!==this.transitionTimeoutId&&(clearTimeout(this.transitionTimeoutId),this.transitionTimeoutId=null),null!==this.threadsExampleOverviewVideoLoadTimer&&(window.clearTimeout(this.threadsExampleOverviewVideoLoadTimer),this.threadsExampleOverviewVideoLoadTimer=null),null!==this.threadsExampleOverviewVideoIdleCallbackId&&"function"==typeof window.cancelIdleCallback&&(window.cancelIdleCallback(this.threadsExampleOverviewVideoIdleCallbackId),this.threadsExampleOverviewVideoIdleCallbackId=null),this.removeDockStyles(!0),this.detachFromCore()}firstUpdated(){"undefined"!=typeof window&&(this._core||this.tryAutoAttachCore(),this.measureContext("button"),this.measureContext("window"),this.contextState.button.anchor={horizontal:"right",vertical:"top"},this.contextState.button.anchorOffset={x:16,y:16},this.contextState.window.anchor={horizontal:"right",vertical:"top"},this.contextState.window.anchorOffset={x:16,y:16},this.hydrateStateFromStorage(),"memories"===this.selectedMenu&&this.ensureMemorySubscription(),this.isOpen&&"floating"!==this.dockMode&&this.applyDockStyles(!0),this.applyAnchorPosition("button"),"floating"===this.dockMode&&(this.hasCustomPosition.window?this.applyAnchorPosition("window"):this.centerContext("window")),this.ensureAnnouncementLoading(),this.updateHostTransform(this.isOpen?"window":"button"))}render(){return this.isOpen?this.renderWindow():this.renderButton()}renderButton(){return(0,l.dy)`
      <div class="console-button-wrapper">
        <button
          class=${["console-button","group","relative","pointer-events-auto","inline-flex","h-12","w-12","items-center","justify-center","rounded-full","border","border-white/20","bg-slate-950/95","text-xs","font-medium","text-white","ring-1","ring-white/10","backdrop-blur-md","transition","hover:border-white/30","hover:bg-slate-900/95","hover:scale-105","focus-visible:outline","focus-visible:outline-2","focus-visible:outline-offset-2","focus-visible:outline-[#BEC2FF]","touch-none","select-none",this.isDragging?"cursor-grabbing":"cursor-grab"].join(" ")}
          type="button"
          aria-label="Web Inspector"
          data-drag-context="button"
          data-dragging=${this.isDragging&&"button"===this.pointerContext?"true":"false"}
          @pointerdown=${this.handlePointerDown}
          @pointermove=${this.handlePointerMove}
          @pointerup=${this.handlePointerUp}
          @pointercancel=${this.handlePointerCancel}
          @click=${this.handleButtonClick}
        >
          <img
            src=${r.Z}
            alt="Inspector logo"
            class="h-5 w-auto"
            loading="lazy"
          />
        </button>
        ${this.renderAnnouncementPreview()}
      </div>
    `}renderWindow(){let e=this.contextState.window,t="floating"!==this.dockMode,i=this.hasAttribute("data-transitioning"),n=t?this.getDockedWindowStyles():{width:`${Math.round(e.size.width)}px`,height:`${Math.round(e.size.height)}px`,minWidth:"600px",minHeight:"200px"},r=this.contextOptions.length>0,a=r?this.renderContextDropdown():l.Ld,o=this.getCoreStatusSummary(),d=r?a:(0,l.dy)`
          <div
            class="flex items-center gap-2 rounded-md border border-dashed border-gray-200 px-2 py-1 text-xs text-gray-400"
          >
            <span>${this.renderIcon("Bot")}</span>
            <span class="truncate">No agents available</span>
          </div>
        `;return(0,l.dy)`
      <section
        class="inspector-window pointer-events-auto relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white text-gray-900 shadow-lg"
        style=${(0,p.V)(n)}
        data-docked=${t}
        data-transitioning=${i}
      >
        ${t?(0,l.dy)`
              <div
                class="dock-resize-handle pointer-events-auto"
                role="presentation"
                aria-hidden="true"
                @pointerdown=${this.handleResizePointerDown}
                @pointermove=${this.handleResizePointerMove}
                @pointerup=${this.handleResizePointerUp}
                @pointercancel=${this.handleResizePointerCancel}
              ></div>
            `:l.Ld}
        <div
          class="flex flex-1 flex-col overflow-hidden bg-white text-gray-800"
        >
          <div
            class="drag-handle relative z-30 flex flex-col border-b border-gray-200 bg-white/95 backdrop-blur-sm ${t?"":this.isDragging&&"window"===this.pointerContext?"cursor-grabbing":"cursor-grab"}"
            data-drag-context="window"
            @pointerdown=${t?void 0:this.handlePointerDown}
            @pointermove=${t?void 0:this.handlePointerMove}
            @pointerup=${t?void 0:this.handlePointerUp}
            @pointercancel=${t?void 0:this.handlePointerCancel}
          >
            <div class="flex flex-wrap items-center gap-3 px-4 py-3">
              <div class="flex items-center min-w-0">
                <img
                  src=${s.Z}
                  alt="Inspector logo"
                  class="h-6 w-auto"
                  loading="lazy"
                />
              </div>
              <div class="ml-auto flex min-w-0 items-center gap-2">
                <div class="min-w-[160px] max-w-xs">${d}</div>
                <div class="flex items-center gap-1">
                  ${this.renderDockControls()}
                  <button
                    class="flex h-8 w-8 items-center justify-center rounded-md transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400 ${"settings"===this.selectedMenu?"bg-gray-100 text-gray-700":"text-gray-400 hover:text-gray-600"}"
                    type="button"
                    aria-label="Settings"
                    aria-pressed=${"settings"===this.selectedMenu}
                    @click=${()=>this.handleMenuSelect("settings"===this.selectedMenu?"ag-ui-events":"settings")}
                  >
                    ${this.renderIcon("Settings")}
                  </button>
                  <button
                    class="flex h-8 w-8 items-center justify-center rounded-md text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400"
                    type="button"
                    aria-label="Close Web Inspector"
                    @pointerdown=${this.handleClosePointerDown}
                    @click=${this.handleCloseClick}
                  >
                    ${this.renderIcon("X")}
                  </button>
                </div>
              </div>
            </div>
            <div
              class="flex flex-wrap items-center gap-2 border-t border-gray-100 px-3 py-2 text-xs"
            >
              ${this.menuItems.map(({key:e,label:t,icon:i})=>{let n=this.selectedMenu===e;return(0,l.dy)`
                  <button
                    type="button"
                    class=${["inline-flex items-center gap-2 rounded-md px-3 py-2 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-300",n?"cpk-tab-active":"cpk-tab-inactive"].join(" ")}
                    aria-pressed=${n}
                    @click=${()=>this.handleMenuSelect(e)}
                  >
                    <span class="cpk-tab-icon">
                      ${e in this.customTabIcons?(0,h.A)(this.customTabIcons[e]):this.renderIcon(i)}
                    </span>
                    <span>${t}</span>
                  </button>
                `})}
              ${"threads"===this.selectedMenu?(0,l.dy)`
                      <a
                        href=${this.getThreadsTalkToEngineerUrl()}
                        target="_blank"
                        rel="noopener"
                        style="margin-left:auto;display:inline-flex;align-items:center;gap:6px;border-radius:6px;border:1px solid #dbdbe5;background:#ffffff;padding:7px 10px;font-size:12px;font-weight:600;color:#57575b;text-decoration:none;"
                        @click=${this.handleTalkToEngineerClick}
                      >
                        Talk to an Engineer
                      </a>
                    `:l.Ld}
            </div>
          </div>
          <div class="flex flex-1 flex-col overflow-hidden">
            <div id="cpk-main-scroll" class="flex-1 overflow-auto">
              ${this.renderAnnouncementBanner()}
              ${this.renderCoreWarningBanner()} ${this.renderMainContent()}
              <slot></slot>
            </div>
            <div class="border-t border-gray-200 bg-gray-50 px-4 py-2">
              <div
                class="flex items-center gap-2 rounded-md px-3 py-2 text-xs ${o.tone} w-full overflow-hidden my-1"
                title=${o.description}
              >
                <span
                  class="flex h-6 w-6 items-center justify-center rounded bg-white/60"
                >
                  ${this.renderIcon("Activity")}
                </span>
                <span class="font-medium">${o.label}</span>
                <span class="truncate text-[11px] opacity-80"
                  >${o.description}</span
                >
              </div>
            </div>
          </div>
        </div>
        <div
          class="resize-handle pointer-events-auto absolute bottom-1 right-1 flex h-5 w-5 cursor-nwse-resize items-center justify-center text-gray-400 transition hover:text-gray-600"
          role="presentation"
          aria-hidden="true"
          @pointerdown=${this.handleResizePointerDown}
          @pointermove=${this.handleResizePointerMove}
          @pointerup=${this.handleResizePointerUp}
          @pointercancel=${this.handleResizePointerCancel}
        >
          <svg
            class="h-3 w-3"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-width="1.5"
          >
            <path d="M5 15L15 5" />
            <path d="M9 15L15 9" />
          </svg>
        </div>
      </section>
    `}hydrateStateFromStorageEarly(){if("undefined"==typeof document||"undefined"==typeof window)return;let e=(0,o.Le)(b);if(e){if("boolean"==typeof e.isOpen&&(this.isOpen=e.isOpen),(0,o.t)(e.dockMode)&&(this.dockMode=e.dockMode),"string"==typeof e.selectedMenu){let t=this.menuItems.find(t=>t.key===e.selectedMenu);t&&(this.selectedMenu=t.key)}"string"==typeof e.selectedContext&&(this.selectedContext=e.selectedContext,this.pendingSelectedContext=e.selectedContext)}}hydrateStateFromStorage(){if("undefined"==typeof document||"undefined"==typeof window)return;let e=(0,o.Le)(b);if(!e)return;let t=e.button;t&&((0,o.c)(t.anchor)&&(this.contextState.button.anchor=t.anchor),(0,o.w7)(t.anchorOffset)&&(this.contextState.button.anchorOffset=t.anchorOffset),"boolean"==typeof t.hasCustomPosition&&(this.hasCustomPosition.button=t.hasCustomPosition));let i=e.window;i&&((0,o.c)(i.anchor)&&(this.contextState.window.anchor=i.anchor),(0,o.w7)(i.anchorOffset)&&(this.contextState.window.anchorOffset=i.anchorOffset),(0,o.ZL)(i.size)&&(this.contextState.window.size=this.clampWindowSize(i.size)),"boolean"==typeof i.hasCustomPosition&&(this.hasCustomPosition.window=i.hasCustomPosition)),"string"==typeof e.selectedContext&&(this.selectedContext=e.selectedContext,this.pendingSelectedContext=e.selectedContext)}get activeContext(){return this.isOpen?"window":"button"}measureContext(e){let t=this.renderRoot?.querySelector("window"===e?".inspector-window":".console-button");t&&(0,a.PN)(this.contextState[e],t,"window"===e?y:v)}centerContext(e){if("undefined"==typeof window)return;let t=this.getViewportSize();(0,a.vh)(this.contextState[e],t,16),e===this.activeContext&&this.updateHostTransform(e),this.hasCustomPosition[e]=!1,this.persistState()}ensureWindowPlacement(){if("undefined"==typeof window)return;if(!this.hasCustomPosition.window){this.centerContext("window");return}let e=this.getViewportSize();(0,a.aV)(this.contextState.window,e,16),(0,a.ut)(this.contextState.window,e,16),this.updateHostTransform("window"),this.persistState()}constrainToViewport(e,t){if("undefined"==typeof window)return e;let i=this.getViewportSize();return(0,a.Nk)(this.contextState[t],e,i,16)}keepPositionWithinViewport(e){if("undefined"==typeof window)return;let t=this.getViewportSize();(0,a.aV)(this.contextState[e],t,16)}getViewportSize(){return"undefined"==typeof window?{...y}:{width:window.innerWidth,height:window.innerHeight}}persistState(){let e={button:{anchor:this.contextState.button.anchor,anchorOffset:this.contextState.button.anchorOffset,hasCustomPosition:this.hasCustomPosition.button},window:{anchor:this.contextState.window.anchor,anchorOffset:this.contextState.window.anchorOffset,size:{width:Math.round(this.contextState.window.size.width),height:Math.round(this.contextState.window.size.height)},hasCustomPosition:this.hasCustomPosition.window},isOpen:this.isOpen,dockMode:this.dockMode,selectedMenu:this.selectedMenu,selectedContext:this.selectedContext};(0,o.iF)(b,e),this.pendingSelectedContext=e.selectedContext??null}clampWindowSize(e){let t="docked-left"===this.dockMode?420:600;return"undefined"==typeof window?{width:Math.max(t,e.width),height:Math.max(200,e.height)}:(0,a.i6)(e,this.getViewportSize(),16,t,200)}setDockMode(e){this.dockMode!==e&&(this.startHostTransition(),this.removeDockStyles(),this.dockMode=e,"floating"!==e?("docked-left"===e&&(this.contextState.window.size.width=500),this.applyDockStyles()):(this.contextState.window.size={...y},this.centerContext("window")),this.persistState(),this.requestUpdate(),this.updateHostTransform("window"))}startHostTransition(e=300){this.setAttribute("data-transitioning","true"),null!==this.transitionTimeoutId&&clearTimeout(this.transitionTimeoutId),this.transitionTimeoutId=setTimeout(()=>{this.removeAttribute("data-transitioning"),this.transitionTimeoutId=null},e)}applyDockStyles(e=!1){if("undefined"==typeof document||!document.body)return;let t=window.getComputedStyle(document.body);if(this.previousBodyMargins={left:t.marginLeft,bottom:t.marginBottom},this.isResizing||e||(document.body.style.transition="margin 300ms ease"),"docked-left"===this.dockMode&&(document.body.style.marginLeft=`${this.contextState.window.size.width}px`),!this.isResizing&&!e){let e=setTimeout(()=>{this.bodyTransitionTimeoutIds.delete(e),"undefined"!=typeof document&&document.body&&(document.body.style.transition="")},300);this.bodyTransitionTimeoutIds.add(e)}}removeDockStyles(e=!1){if("undefined"!=typeof document&&document.body){if(this.isResizing||e||(document.body.style.transition="margin 300ms ease"),this.previousBodyMargins?(document.body.style.marginLeft=this.previousBodyMargins.left,document.body.style.marginBottom=this.previousBodyMargins.bottom,this.previousBodyMargins=null):(document.body.style.marginLeft="",document.body.style.marginBottom=""),e)document.body.style.transition="";else{let e=setTimeout(()=>{this.bodyTransitionTimeoutIds.delete(e),"undefined"!=typeof document&&document.body&&(document.body.style.transition="")},300);this.bodyTransitionTimeoutIds.add(e)}}}updateHostTransform(e=this.activeContext){if(e===this.activeContext){if(this.isOpen&&"docked-left"===this.dockMode)this.style.transform="translate3d(0, 0, 0)";else{let{position:t}=this.contextState[e];this.style.transform=`translate3d(${t.x}px, ${t.y}px, 0)`}}}setDragging(e){this.isDragging!==e&&(this.isDragging=e,this.requestUpdate())}updateAnchorFromPosition(e){if("undefined"==typeof window)return;let t=this.getViewportSize();(0,a.ut)(this.contextState[e],t,16)}snapButtonToCorner(){if("undefined"==typeof window)return;let e=this.getViewportSize(),t=this.contextState.button,i=t.position.x+t.size.width/2,n=t.position.y+t.size.height/2;t.anchor={horizontal:i<e.width/2?"left":"right",vertical:n<e.height/2?"top":"bottom"},t.anchorOffset={x:16,y:16},this.startHostTransition(),this.applyAnchorPosition("button")}applyAnchorPosition(e){if("undefined"==typeof window)return;let t=this.getViewportSize();(0,a.nJ)(this.contextState[e],t,16),this.updateHostTransform(e),this.persistState()}resetResizeTracking(){this.resizePointerId=null,this.resizeStart=null,this.resizeInitialSize=null,this.isResizing=!1}resetPointerTracking(){this.pointerId=null,this.dragStart=null,this.pointerContext=null,this.setDragging(!1),this.draggedDuringInteraction=!1}openInspector(){this.isOpen||(this.showAnnouncementPreview=!1,this.ensureAnnouncementLoading(),this.isOpen=!0,this.persistState(),"floating"!==this.dockMode&&this.applyDockStyles(),this.ensureWindowPlacement(),this.requestUpdate(),this.updateComplete.then(()=>{this.measureContext("window"),"floating"===this.dockMode?this.hasCustomPosition.window?this.applyAnchorPosition("window"):this.centerContext("window"):this.updateHostTransform("window")}))}closeInspector(){this.isOpen&&(this.isOpen=!1,"floating"!==this.dockMode&&this.removeDockStyles(),this.persistState(),this.updateHostTransform("button"),this.requestUpdate(),this.updateComplete.then(()=>{this.measureContext("button"),this.applyAnchorPosition("button")}))}renderIcon(e){let t=u[e];return t?(0,h.A)(`<svg ${this.serializeAttributes({xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.5","stroke-linecap":"round","stroke-linejoin":"round",class:"h-3.5 w-3.5"})}>${t.map(([e,t])=>`<${e} ${this.serializeAttributes(t)} />`).join("")}</svg>`):l.Ld}renderDockControls(){return"floating"===this.dockMode?(0,l.dy)`
        <button
          class="flex h-8 w-8 items-center justify-center rounded-md text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400"
          type="button"
          aria-label="Dock to left"
          title="Dock Left"
          @click=${()=>this.handleDockClick("docked-left")}
        >
          ${this.renderIcon("PanelLeft")}
        </button>
      `:(0,l.dy)`
        <button
          class="flex h-8 w-8 items-center justify-center rounded-md text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400"
          type="button"
          aria-label="Float window"
          title="Float"
          @click=${()=>this.handleDockClick("floating")}
        >
          ${this.renderIcon("Maximize2")}
        </button>
      `}getDockedWindowStyles(){return"docked-left"===this.dockMode?{position:"fixed",top:"0",left:"0",bottom:"0",width:`${Math.round(this.contextState.window.size.width)}px`,height:"100vh",minWidth:"420px",borderRadius:"0"}:{width:`${Math.round(this.contextState.window.size.width)}px`,height:`${Math.round(this.contextState.window.size.height)}px`,minWidth:"600px",minHeight:"200px"}}handleDockClick(e){this.setDockMode(e)}serializeAttributes(e){return Object.entries(e).filter(([e,t])=>"key"!==e&&null!=t&&""!==t).map(([e,t])=>`${e}="${String(t).replace(/"/g,"&quot;")}"`).join(" ")}sanitizeForLogging(e,t=0,i=new WeakSet){if(void 0===e)return"[undefined]";if(null===e||"number"==typeof e||"boolean"==typeof e||"string"==typeof e)return e;if("bigint"==typeof e||"symbol"==typeof e||"function"==typeof e)return String(e);if(e instanceof Date)return e.toISOString();if(Array.isArray(e))return t>=4?"[Truncated depth]":e.map(e=>this.sanitizeForLogging(e,t+1,i));if("object"==typeof e){if(i.has(e))return"[Circular]";if(i.add(e),t>=4)return"[Truncated depth]";let n={};for(let[s,r]of Object.entries(e))n[s]=this.sanitizeForLogging(r,t+1,i);return n}return String(e)}normalizeEventPayload(e,t){if(t&&"object"==typeof t&&"event"in t){let{event:e,...i}=t,n=0===Object.keys(i).length?e:{event:e,...i};return this.sanitizeForLogging(n)}return this.sanitizeForLogging(t)}normalizeMessageContent(e){if("string"==typeof e)return e;if(e&&"object"==typeof e&&"text"in e){let t=e.text;if("string"==typeof t)return t}if(null==e)return"";if("object"==typeof e)try{return JSON.stringify(this.sanitizeForLogging(e))}catch{return""}return String(e)}normalizeToolCalls(e){return Array.isArray(e)?e.map(e=>{if(!e||"object"!=typeof e)return null;let t=e.function,i="string"==typeof t?.name?t.name:"string"==typeof e.toolName?e.toolName:void 0,n=t&&"arguments"in t?t.arguments:e.arguments,s={id:"string"==typeof e.id?e.id:void 0,toolName:"string"==typeof e.toolName?e.toolName:i,status:"string"==typeof e.status?e.status:void 0};return i&&(s.function={name:i,arguments:this.sanitizeForLogging(n)}),s}).filter(e=>!!e):[]}normalizeAgentMessage(e){if(!e||"object"!=typeof e)return null;let t="string"==typeof e.role?e.role:"unknown",i=this.normalizeMessageContent(e.content),n=this.normalizeToolCalls(e.toolCalls);return{id:"string"==typeof e.id?e.id:void 0,role:t,contentText:i,contentRaw:void 0!==e.content?this.sanitizeForLogging(e.content):void 0,toolCalls:n,activityType:"string"==typeof e.activityType?e.activityType:void 0}}normalizeAgentMessages(e){return Array.isArray(e)?e.map(e=>this.normalizeAgentMessage(e)).filter(e=>null!==e):null}normalizeContextStore(e){if(!e||"object"!=typeof e)return{};let t={};for(let[i,n]of Object.entries(e))n&&"object"==typeof n&&"value"in n?t[i]={description:"string"==typeof n.description&&n.description.trim().length>0?n.description:void 0,value:n.value}:t[i]={value:n};return t}renderCoreWarningBanner(){return this._core?l.Ld:(0,l.dy)`
      <div
        class="mx-4 my-3 flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800"
      >
        <span class="mt-0.5 shrink-0 text-amber-600"
          >${this.renderIcon("AlertTriangle")}</span
        >
        <div class="space-y-1">
          <div class="font-semibold text-amber-900">
            CopilotKit core not attached
          </div>
          <p class="text-[11px] leading-snug text-amber-800">
            Pass a live <code>CopilotKitCore</code> instance to
            <code>&lt;cpk-web-inspector&gt;</code> or expose it on
            <code>window.__COPILOTKIT_CORE__</code> for auto-attach.
          </p>
        </div>
      </div>
    `}getCoreStatusSummary(){if(!this._core)return{label:"Core not attached",tone:"border border-amber-200 bg-amber-50 text-amber-800",description:"Pass a CopilotKitCore instance to <cpk-web-inspector> or enable auto-attach."};let e=this.runtimeStatus??g.yM.Disconnected,t=this.lastCoreError?.message;return e===g.yM.Error?{label:"Runtime error",tone:"border border-rose-200 bg-rose-50 text-rose-700",description:t??"CopilotKit runtime reported an error."}:e===g.yM.Connecting?{label:"Connecting",tone:"border border-amber-200 bg-amber-50 text-amber-800",description:"Waiting for CopilotKit runtime to finish connecting."}:e===g.yM.Connected?{label:"Connected",tone:"border border-emerald-200 bg-emerald-50 text-emerald-700",description:"Live runtime connection established."}:{label:"Disconnected",tone:"border border-gray-200 bg-gray-50 text-gray-700",description:t??"Waiting for CopilotKit runtime to connect."}}renderMainContent(){return"ag-ui-events"===this.selectedMenu?this.renderEventsTable():"agents"===this.selectedMenu?this.renderAgentsView():"frontend-tools"===this.selectedMenu?this.renderToolsView():"agent-context"===this.selectedMenu?this.renderContextView():"threads"===this.selectedMenu?this.renderThreadsView():"memories"===this.selectedMenu?this.renderMemoriesView():"settings"===this.selectedMenu?this.renderSettingsPanel():l.Ld}renderSettingsPanel(){let e=this.core?.telemetryDisabled??!1;return(0,l.dy)`
      <div class="flex h-full flex-col overflow-hidden">
        <div class="overflow-auto p-4">
          <div class="space-y-3">
            <h2 class="text-sm font-semibold text-slate-900">Settings</h2>

            <div class="space-y-2">
              <h3 class="text-sm text-slate-500">Privacy</h3>
              <div
                class="rounded-lg border border-slate-200 bg-white p-4 space-y-3"
              >
                <p class="text-sm text-gray-600 flex items-start gap-2">
                  <span>${e?"❌":"✅"}</span>
                  <span>
                    ${e?"You have disabled anonymous interaction data collection.":"CopilotKit is currently collecting anonymous interaction data from the inspector so we know which features people use. We never collect message content, agent state, prompts, or completions."}
                  </span>
                </p>
                <a
                  class="inline-flex items-center gap-1 text-sm text-slate-700 underline hover:text-slate-900"
                  href=${d.Rd}
                  target="_blank"
                  rel="noopener"
                  >Learn more →</a
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    `}trackBannerClickedOnce(e){if(this.core?.telemetryDisabled)return;let t=this.announcementTimestamp;if(!t)return;let i=`${t}:${e.cta}`;this.clickedBannerIds.has(i)||(this.clickedBannerIds.add(i),(0,d.DI)({banner_id:t,cta:e.cta,cta_label:this.announcementCtaLabel??void 0}))}trackThreadsViewStateOnce(e,t){if(this.core?.telemetryDisabled)return;let i=`${e}:${this.getThreadServiceStatus()}`;if(this.viewedThreadsTelemetryStates.has(i))return;this.viewedThreadsTelemetryStates.add(i);let n=this.getThreadsTelemetryProps({thread_count:t});"locked"===e?(0,d._F)(n):"empty_enabled"===e?(0,d.Sg)(n):(0,d.mI)(n)}shouldRenderExampleThreads(e,t){return this.areThreadEndpointsAvailable()&&!t&&0===e.length}getVisibleThreads(e,t){return this.shouldRenderExampleThreads(e,t)?S:e}isExampleThreadId(e){return S.some(t=>t.id===e)}getExampleThreadProvider(e){let t=this.exampleThreadProviders.get(e);if(t)return t;let i=S.find(t=>t.id===e),n=E[e],s={getThreadMetadata:async()=>i?{id:i.id,name:i.name,agentId:i.agentId,endUserId:"example-user",status:"completed",updatedAt:i.updatedAt}:null,getMessages:async()=>n?.messages??[],getEvents:async()=>n?.events??[],getState:async()=>n?.state??null};return this.exampleThreadProviders.set(e,s),s}trackThreadsExampleViewedOnce(){if(!this.core?.telemetryDisabled)for(let e of S)this.viewedExampleThreadIds.has(e.id)||(this.viewedExampleThreadIds.add(e.id),(0,d.Ap)(this.getThreadsTelemetryProps({example_thread_id:e.id,thread_count:0})))}trackThreadsExampleSelectedOnce(e){!this.core?.telemetryDisabled&&(this.selectedExampleThreadIds.has(e)||(this.selectedExampleThreadIds.add(e),(0,d.kC)(this.getThreadsTelemetryProps({example_thread_id:e,thread_count:0}))))}getCurrentExampleTourProps(){let e=C[this.exampleTourStep]??C[0];return this.getThreadsTelemetryProps({example_thread_id:this.selectedThreadId??void 0,thread_count:0,tour_step:this.exampleTourStep+1,tour_tab:e?.tab})}trackThreadsExampleTourStepViewedOnce(){if(this.core?.telemetryDisabled||!this.selectedThreadId||!(C[this.exampleTourStep]??C[0]))return;let e=`${this.selectedThreadId}:${this.exampleTourStep}`;this.viewedExampleTourSteps.has(e)||(this.viewedExampleTourSteps.add(e),(0,d._$)(this.getCurrentExampleTourProps()))}syncExampleTourTab(){let e=C[this.exampleTourStep]??C[0];e&&this.updateComplete.then(()=>{this.shadowRoot?.querySelector("cpk-thread-details")?.selectTab?.(e.tab)})}startExampleTour(e){this.selectedThreadId&&(this.exampleTourActive=!0,this.exampleTourStep=0,e?(this.exampleTourAutoShown=!0,this.core?.telemetryDisabled||(0,d.Cl)(this.getCurrentExampleTourProps())):this.core?.telemetryDisabled||(0,d.Fs)(this.getCurrentExampleTourProps()),this.trackThreadsExampleTourStepViewedOnce(),this.syncExampleTourTab(),this.requestUpdate())}setExampleTourStep(e){this.exampleTourStep=Math.max(0,Math.min(C.length-1,e)),this.trackThreadsExampleTourStepViewedOnce(),this.syncExampleTourTab(),this.requestUpdate()}dismissExampleTour(e){if(!this.selectedThreadId)return;let t={...this.getCurrentExampleTourProps(),dismiss_method:e};this.exampleTourActive=!1,this.exampleTourDismissed=!0,this.writeThreadsExampleTourDismissed(),this.core?.telemetryDisabled||("done"===e?(0,d.qI)(t):(0,d.t4)(t)),this.requestUpdate()}handleThreadsThreadSelected(e,t){if(t&&this.selectedThreadId===e){this.selectedThreadId=null,this.exampleTourActive=!1,this.requestUpdate();return}this.selectedThreadId=e,t&&this.isExampleThreadId(e)?(this.trackThreadsExampleSelectedOnce(e),this.exampleTourDismissed||this.exampleTourAutoShown?this.exampleTourActive=!1:this.startExampleTour(!0)):this.exampleTourActive=!1,this.requestUpdate()}readThreadsExampleTourDismissed(){if("undefined"==typeof window)return!1;try{let e=window.localStorage.getItem(_);if(!e)return!1;return!0===JSON.parse(e).dismissed}catch{return!1}}writeThreadsExampleTourDismissed(){if("undefined"!=typeof window)try{window.localStorage.setItem(_,JSON.stringify({dismissed:!0}))}catch{}}scheduleThreadsExampleOverviewVideoLoad(){if(this.threadsExampleOverviewVideoShouldLoad||null!==this.threadsExampleOverviewVideoLoadTimer||null!==this.threadsExampleOverviewVideoIdleCallbackId||"undefined"==typeof window||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;let e=()=>{this.threadsExampleOverviewVideoLoadTimer=null,this.threadsExampleOverviewVideoIdleCallbackId=null,this.threadsExampleOverviewVideoShouldLoad=!0,this.requestUpdate()};if("function"==typeof window.requestIdleCallback){this.threadsExampleOverviewVideoIdleCallbackId=window.requestIdleCallback(e,{timeout:1200});return}this.threadsExampleOverviewVideoLoadTimer=window.setTimeout(e,450)}renderThreadsExampleOverviewVideo(){return this.scheduleThreadsExampleOverviewVideoLoad(),(0,l.dy)`
      <div class="cpk-threads-overview-video-frame" aria-hidden="true">
        ${this.threadsExampleOverviewVideoShouldLoad?(0,l.dy)`
                <video
                  class="cpk-threads-overview-video"
                  data-ready=${this.threadsExampleOverviewVideoReady}
                  src=${"https://cdn.copilotkit.ai/corp-site/videos/copilotkit-generative-ui-agentic-frontend-demo.webm"}
                  autoplay
                  loop
                  muted
                  playsinline
                  preload="metadata"
                  @loadeddata=${this.handleThreadsExampleOverviewVideoLoaded}
                ></video>
              `:l.Ld}
      </div>
    `}renderThreadsExampleOverview(){return(0,l.dy)`
      <div
        style="
          flex: 1;
          min-width: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px;
          background: #f7f7f9;
        "
      >
        <div style="max-width: 440px; color: #57575b;">
          <h2
            style="
              margin: 0 0 10px;
              font-size: 20px;
              line-height: 1.25;
              font-weight: 600;
              color: #010507;
            "
          >
            Threads are persistent, inspectable conversations
          </h2>
          ${this.renderThreadsExampleOverviewVideo()}
          <p
            style="
              margin: 0 0 16px;
              font-size: 13px;
              line-height: 1.55;
              color: #57575b;
            "
          >
            Take a tour with the example threads in the sidebar. Then, start
            chatting in your app to create the first real thread.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <a
              href=${this.getThreadsDocsUrl()}
              target="_blank"
              rel="noopener"
              style="
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 6px;
                min-height: 34px;
                border-radius: 6px;
                background: #010507;
                padding: 8px 12px;
                font-size: 12px;
                font-weight: 600;
                color: #ffffff;
                text-decoration: none;
              "
            >
              Learn how Threads work
            </a>
            <a
              href=${this.getSelfHostedIntelligenceUrl()}
              target="_blank"
              rel="noopener"
              style="
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 6px;
                min-height: 34px;
                border-radius: 6px;
                border: 1px solid #dbdbe5;
                background: #ffffff;
                padding: 8px 12px;
                font-size: 12px;
                font-weight: 600;
                color: #010507;
                text-decoration: none;
              "
            >
              Explore self-hosted Intelligence
            </a>
          </div>
        </div>
      </div>
    `}renderThreadsExampleTour(){if(!this.selectedThreadId||!this.isExampleThreadId(this.selectedThreadId))return l.Ld;if(!this.exampleTourActive)return(0,l.dy)`
        <button
          type="button"
          style="
            position: absolute;
            right: 16px;
            bottom: 16px;
            z-index: 2;
            border: 1px solid #dbdbe5;
            border-radius: 6px;
            background: #ffffff;
            padding: 7px 10px;
            color: #57575b;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 8px 18px rgba(1, 5, 7, 0.08);
          "
          @click=${()=>this.startExampleTour(!1)}
        >
          Show tour
        </button>
      `;let e=C[this.exampleTourStep]??C[0],t=0===this.exampleTourStep,i=this.exampleTourStep===C.length-1;return(0,l.dy)`
      <div
        role="dialog"
        aria-label="Example thread tour"
        style="
          position: absolute;
          right: 16px;
          bottom: 16px;
          z-index: 3;
          width: min(340px, calc(100% - 32px));
          border: 1px solid #dbdbe5;
          border-radius: 8px;
          background: #ffffff;
          padding: 14px;
          box-shadow: 0 16px 36px rgba(1, 5, 7, 0.14);
          color: #57575b;
        "
      >
        <div
          style="
            margin-bottom: 8px;
            font-family: 'Spline Sans Mono', monospace;
            font-size: 10px;
            font-weight: 600;
            color: #189370;
            text-transform: uppercase;
          "
        >
          ${this.exampleTourStep+1}/${C.length}
          ${e.label}
        </div>
        <div
          style="
            margin-bottom: 6px;
            font-size: 14px;
            line-height: 1.35;
            font-weight: 600;
            color: #010507;
          "
        >
          ${e.title}
        </div>
        <div style="font-size: 12px; line-height: 1.5; color: #57575b;">
          ${e.body}
        </div>
        <div
          style="
            display: flex;
            justify-content: space-between;
            gap: 8px;
            margin-top: 14px;
          "
        >
          <button
            type="button"
            style="border:0;background:transparent;color:#838389;font-size:12px;font-weight:600;cursor:pointer;padding:7px 0;"
            @click=${()=>this.dismissExampleTour("skip")}
          >
            Skip
          </button>
          <div style="display:flex;gap:8px;">
            <button
              type="button"
              style="border:1px solid #dbdbe5;border-radius:6px;background:#ffffff;color:#57575b;font-size:12px;font-weight:600;cursor:pointer;padding:7px 10px;"
              ?disabled=${t}
              @click=${()=>this.setExampleTourStep(this.exampleTourStep-1)}
            >
              Back
            </button>
            <button
              type="button"
              style="border:1px solid #010507;border-radius:6px;background:#010507;color:#ffffff;font-size:12px;font-weight:600;cursor:pointer;padding:7px 10px;"
              @click=${()=>i?this.dismissExampleTour("done"):this.setExampleTourStep(this.exampleTourStep+1)}
            >
              ${i?"Done":"Next"}
            </button>
          </div>
        </div>
      </div>
    `}renderThreadsLockedBackgroundMockup(){return(0,l.dy)`
      <div
        aria-hidden="true"
        style="
          position: absolute;
          inset: 0;
          display: grid;
          grid-template-columns: minmax(180px, 28%) 1fr;
          overflow: hidden;
          opacity: 0.58;
          pointer-events: none;
        "
      >
        <div
          style="
            display: flex;
            flex-direction: column;
            gap: 12px;
            padding: 28px 24px;
            border-right: 1px solid #dbdbe5;
            background: #fafafa;
          "
        >
          ${[{width:74,accent:!0},{width:92},{width:68},{width:84},{width:58},{width:76}].map(e=>(0,l.dy)`
              <div
                style="
                  padding: 12px;
                  border-radius: 8px;
                  background: ${e.accent?"#eee6fe":"#ffffff"};
                  box-shadow: inset 0 0 0 1px #eeeef4;
                "
              >
                <div
                  style="
                    height: 8px;
                    width: ${e.width}%;
                    border-radius: 99px;
                    background: ${e.accent?"#a984f5":"#d7d7df"};
                  "
                ></div>
                <div
                  style="
                    height: 6px;
                    width: 88%;
                    margin-top: 10px;
                    border-radius: 99px;
                    background: #e3e3eb;
                  "
                ></div>
                <div
                  style="
                    height: 6px;
                    width: 62%;
                    margin-top: 7px;
                    border-radius: 99px;
                    background: #e8e8ef;
                  "
                ></div>
              </div>
            `)}
        </div>
        <div
          style="
            min-width: 0;
            padding: 42px 48px;
            background: #ffffff;
          "
        >
          <div
            style="
              height: 10px;
              width: 180px;
              border-radius: 99px;
              background: #d7d7df;
            "
          ></div>
          <div
            style="
              height: 8px;
              width: min(520px, 58%);
              margin-top: 28px;
              border-radius: 99px;
              background: #e3e3eb;
            "
          ></div>
          <div
            style="
              height: 8px;
              width: min(430px, 48%);
              margin-top: 12px;
              border-radius: 99px;
              background: #e8e8ef;
            "
          ></div>
          <div
            style="
              display: grid;
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 16px;
              max-width: 620px;
              margin-top: 30px;
            "
          >
            <div
              style="
                height: 116px;
                border-radius: 8px;
                background: #f5f5f8;
                box-shadow: inset 0 0 0 1px #eeeef4;
              "
            ></div>
            <div
              style="
                height: 116px;
                border-radius: 8px;
                background: #f5f5f8;
                box-shadow: inset 0 0 0 1px #eeeef4;
              "
            ></div>
          </div>
          <div
            style="
              height: 10px;
              width: min(680px, 74%);
              margin-top: 34px;
              border-radius: 99px;
              background: #e3e3eb;
            "
          ></div>
          <div
            style="
              height: 10px;
              width: min(560px, 60%);
              margin-top: 14px;
              border-radius: 99px;
              background: #e8e8ef;
            "
          ></div>
        </div>
      </div>
    `}renderThreadsLockedView(){return this.trackThreadsViewStateOnce("locked",0),(0,l.dy)`
      <div
        style="
          position: relative;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px;
          overflow: hidden;
          background: #ffffff;
        "
      >
        ${this.renderThreadsLockedBackgroundMockup()}
        <div
          aria-hidden="true"
          style="
            position: absolute;
            inset: 0;
            pointer-events: none;
            background:
              radial-gradient(circle at center, rgba(255,255,255,0.9) 0, rgba(255,255,255,0.78) 24%, rgba(255,255,255,0.34) 48%, rgba(255,255,255,0.56) 100%);
          "
        ></div>
        <div
          style="
            position: relative;
            z-index: 1;
            max-width: 440px;
            text-align: center;
            color: #57575b;
          "
        >
          <div
            aria-hidden="true"
            style="
              margin: 0 auto 18px;
              display: flex;
              justify-content: center;
            "
          >
            <div
              style="
                display: flex;
                height: 44px;
                width: 44px;
                align-items: center;
                justify-content: center;
                border: 1px solid #dfd6fb;
                border-radius: 8px;
                background: #eee6fe;
                color: #57575b;
                box-shadow: 0 8px 18px rgba(87, 87, 91, 0.14);
              "
            >
              ${this.renderIcon("Lock")}
            </div>
          </div>
          <h2
            style="
              margin: 0 0 8px;
              font-size: 16px;
              line-height: 1.35;
              font-weight: 600;
              color: #010507;
            "
          >
            Enable Intelligence to inspect Threads.
          </h2>
          <p
            style="
              margin: 0 auto 18px;
              max-width: 380px;
              font-size: 13px;
              line-height: 1.55;
              color: #57575b;
            "
          >
            Persist conversations and inspect saved thread history from the
            Inspector.
          </p>
          <div
            style="
              display: flex;
              flex-wrap: wrap;
              justify-content: center;
              gap: 8px;
            "
          >
            <a
              href=${this.getThreadsIntelligenceSignupUrl()}
              target="_blank"
              rel="noopener"
              style="
                display: inline-flex;
                min-height: 34px;
                align-items: center;
                justify-content: center;
                gap: 6px;
                border-radius: 6px;
                border: 1px solid #dbdbe5;
                background: #ffffff;
                padding: 8px 12px;
                font-size: 12px;
                font-weight: 600;
                color: #57575b;
                text-decoration: none;
              "
              @click=${this.handleThreadsIntelligenceSignupClick}
            >
              Sign up for Intelligence
            </a>
          </div>
        </div>
      </div>
    `}renderMemoryRealtimeIndicator(){let e=this._memoriesRealtimeStatus,t="connected"===e;return(0,l.dy)`
      <span
        style="
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 10px;
          font-weight: 500;
          color: ${t?"#57575b":"#838389"};
        "
      >
        <span
          style="
            display: inline-block;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: ${t?"#22c55e":"connecting"===e?"#f59e0b":"#9ca3af"};
          "
        ></span>
        ${"connected"===e?"live":"connecting"===e?"reconnecting":"offline"}
      </span>
    `}renderMemoriesView(){return this.core?.intelligence&&this._memoriesAvailable?this._memoriesError&&0===this._memories.length?(0,l.dy)`
        <div
          style="
            display: flex;
            height: 100%;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 8px;
            color: #838389;
          "
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#c0333a"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span style="font-size: 13px; color: #c0333a;">
            Failed to load memories
          </span>
          <span
            style="
              max-width: 320px;
              text-align: center;
              font-size: 11px;
              line-height: 1.5;
              color: #c0333a;
            "
          >
            ${this._memoriesError.message}
          </span>
        </div>
      `:this._memoriesLoading&&0===this._memories.length?(0,l.dy)`
        <div
          style="
            display: flex;
            height: 100%;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 8px;
            color: #838389;
          "
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#c0c0c8"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
          <span style="font-size: 13px">Loading memories…</span>
        </div>
      `:(0,l.dy)`
      <div style="display:flex;height:100%;overflow:hidden;flex-direction:column;">
        <div class="cpk-section-header" style="display:flex;align-items:center;justify-content:space-between;">
          <h4>Learning</h4>
          <div style="display:flex;align-items:center;gap:6px;">
            ${this.renderMemoryRealtimeIndicator()}
            <span
              style="
                font-size: 11px;
                font-weight: 500;
                color: #57575b;
                background: rgba(0,0,0,0.07);
                border-radius: 9999px;
                padding: 1px 7px;
              "
            >
              ${this._memories.length}
            </span>
          </div>
        </div>
        ${this._memoriesError?(0,l.dy)`
                <div
                  role="alert"
                  style="
                    display: flex;
                    align-items: flex-start;
                    gap: 8px;
                    flex-shrink: 0;
                    border-bottom: 1px solid #f1c7c9;
                    background: #fdf3f3;
                    padding: 8px 12px;
                    color: #c0333a;
                    font-size: 12px;
                    line-height: 1.45;
                  "
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c0333a"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    style="flex-shrink:0;margin-top:1px;"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span>Action failed: ${this._memoriesError.message}</span>
                </div>
              `:l.Ld}
        <div style="flex:1;min-height:0;overflow:hidden;">
          <cpk-memory-list
            style="height:100%;"
            .memories=${this._memories}
          ></cpk-memory-list>
        </div>
      </div>
    `:(0,l.dy)`
        <div
          style="
            position: relative;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 32px;
            overflow: hidden;
            background: #ffffff;
          "
        >
          ${this.renderThreadsLockedBackgroundMockup()}
          <div
            aria-hidden="true"
            style="
              position: absolute;
              inset: 0;
              pointer-events: none;
              background:
                radial-gradient(circle at center, rgba(255,255,255,0.9) 0, rgba(255,255,255,0.78) 24%, rgba(255,255,255,0.34) 48%, rgba(255,255,255,0.56) 100%);
            "
          ></div>
          <div
            style="
              position: relative;
              z-index: 1;
              max-width: 440px;
              text-align: center;
              color: #57575b;
            "
          >
            <div
              aria-hidden="true"
              style="
                margin: 0 auto 18px;
                display: flex;
                justify-content: center;
              "
            >
              <div
                style="
                  display: flex;
                  height: 44px;
                  width: 44px;
                  align-items: center;
                  justify-content: center;
                  border: 1px solid #dfd6fb;
                  border-radius: 8px;
                  background: #eee6fe;
                  color: #57575b;
                  box-shadow: 0 8px 18px rgba(87, 87, 91, 0.14);
                "
              >
                ${this.renderIcon("Lock")}
              </div>
            </div>
            <h2
              style="
                margin: 0 0 8px;
                font-size: 16px;
                line-height: 1.35;
                font-weight: 600;
                color: #010507;
              "
            >
              Long-term memory
            </h2>
            <p
              style="
                margin: 0 auto 18px;
                max-width: 380px;
                font-size: 13px;
                line-height: 1.55;
                color: #57575b;
              "
            >
              ${this._memoryStoreUnsupported?"Long-term memory isn't available in this version of the @copilotkit SDK. Upgrade @copilotkit/core (and @copilotkit/react) to a version that supports memory.":"Long-term memory isn't enabled on this deployment."}
            </p>
            <div
              style="
                display: flex;
                flex-wrap: wrap;
                justify-content: center;
                gap: 8px;
              "
            >
              <a
                href=${this.getTalkToEngineerUrl()}
                target="_blank"
                rel="noopener"
                style="
                  display: inline-flex;
                  min-height: 34px;
                  align-items: center;
                  justify-content: center;
                  gap: 6px;
                  border-radius: 6px;
                  background: #010507;
                  padding: 8px 12px;
                  font-size: 12px;
                  font-weight: 600;
                  color: #ffffff;
                  text-decoration: none;
                "
                @click=${this.handleThreadsTalkToEngineerClick}
              >
                Talk to an Engineer
              </a>
              <a
                href=${this.getIntelligenceSignupUrl()}
                target="_blank"
                rel="noopener"
                style="
                  display: inline-flex;
                  min-height: 34px;
                  align-items: center;
                  justify-content: center;
                  gap: 6px;
                  border-radius: 6px;
                  border: 1px solid #dbdbe5;
                  background: #ffffff;
                  padding: 8px 12px;
                  font-size: 12px;
                  font-weight: 600;
                  color: #57575b;
                  text-decoration: none;
                "
                @click=${this.handleThreadsIntelligenceSignupClick}
              >
                Sign up for Intelligence
              </a>
            </div>
          </div>
        </div>
      `}renderThreadsView(){if(!this.areThreadEndpointsAvailable())return this.renderThreadsLockedView();let{displayThreads:e,threadsErrorMessage:t}=this.getActiveThreadsState(),i=this.shouldRenderExampleThreads(e,t),n=this.getVisibleThreads(e,t);i&&this.trackThreadsExampleViewedOnce();let s=null!=this.selectedThreadId?n.find(e=>e.id===this.selectedThreadId)??null:null,r=this.isExampleThreadId(s?.id);return t||this.trackThreadsViewStateOnce(0===e.length?"empty_enabled":"enabled",e.length),(0,l.dy)`
      <div style="display:flex;height:100%;overflow:hidden;flex-direction:column;">
        <div style="display:flex;min-height:0;flex:1;overflow:hidden;">
          <!-- Left sidebar: thread list -->
          <div
            style="width:${this.threadListWidth}px;flex-shrink:0;overflow:hidden;display:flex;flex-direction:column;border-right:1px solid #DBDBE5;"
          >
            <cpk-thread-list
              style="height:100%;"
              .threads=${n}
              .selectedThreadId=${this.selectedThreadId}
              .errorMessage=${t}
              @threadSelected=${e=>{this.handleThreadsThreadSelected(e.detail,i)}}
            ></cpk-thread-list>
          </div>

          <!-- Resize divider -->
          <div
            style="width:4px;flex-shrink:0;cursor:col-resize;background:transparent;position:relative;z-index:1;"
            @pointerdown=${this.handleThreadDividerPointerDown}
            @pointermove=${this.handleThreadDividerPointerMove}
            @pointerup=${this.handleThreadDividerPointerUp}
            @pointercancel=${this.handleThreadDividerPointerUp}
          ></div>

          <!-- Center + right: thread details or empty state -->
          <div style="flex:1;min-width:0;overflow:hidden;display:flex;position:relative;">
            ${s?(0,l.dy)`<cpk-thread-details
                    style="flex:1;min-width:0;"
                    .threadId=${s.id}
                    .thread=${s}
                    .provider=${r?this.getExampleThreadProvider(s.id):null}
                    .runtimeUrl=${this._core?.runtimeUrl??""}
                    .headers=${this._core?.headers??{}}
                    .threadInspectionAvailable=${r||this._core?.threadEndpoints?.inspect!==!1}
                    .liveMessageVersion=${this.liveMessageVersion.get(s.id)??0}
                    .agentStateInput=${this.getLatestStateForAgent(s.agentId)}
                    .agentEventsInput=${this.agentEvents.get(s.agentId)??[]}
                  ></cpk-thread-details>
                  ${r?this.renderThreadsExampleTour():l.Ld}`:i?this.renderThreadsExampleOverview():(0,l.dy)`
                    <div
                      style="
                        flex: 1;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        gap: 8px;
                        color: #838389;
                      "
                    >
                      <svg
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#c0c0c8"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                      <span style="font-size: 13px">${0===e.length?"No threads yet":"Select a thread to inspect"}</span>
                    </div>
                  `}
          </div>
        </div>
      </div>
    `}renderEventsTable(){let e=this.getEventsForSelectedContext(),t=this.filterEvents(e),i="all-agents"===this.selectedContext?"all agents":`agent ${this.selectedContext}`;return 0===e.length?(0,l.dy)`
        <div
          class="flex h-full flex-col items-center justify-center gap-2 px-4 py-10 text-center"
        >
          <div class="text-gray-300 [&>svg]:!h-8 [&>svg]:!w-8">
            ${this.renderIcon("Zap")}
          </div>
          <span class="text-sm text-gray-600">No events yet</span>
          <span class="max-w-[240px] text-xs leading-snug text-gray-400"
            >Events are recorded live. Run the agent to see them here.</span
          >
        </div>
      `:0===t.length?(0,l.dy)`
        <div
          class="flex h-full items-center justify-center px-4 py-8 text-center"
        >
          <div class="max-w-md space-y-3">
            <div
              class="flex justify-center text-gray-300 [&>svg]:!h-8 [&>svg]:!w-8"
            >
              ${this.renderIcon("Filter")}
            </div>
            <p class="text-sm text-gray-600">
              No events match the current filters.
            </p>
            <div>
              <button
                type="button"
                class="inline-flex items-center gap-1 rounded-md bg-gray-900 px-3 py-1.5 text-[11px] font-medium text-white transition hover:bg-gray-800"
                @click=${this.resetEventFilters}
              >
                ${this.renderIcon("RefreshCw")}
                <span>Reset filters</span>
              </button>
            </div>
          </div>
        </div>
      `:(0,l.dy)`
      <div class="flex h-full flex-col">
        <div
          class="flex flex-col gap-1.5 border-b border-gray-200 bg-white px-4 py-2.5"
        >
          <div class="flex flex-wrap items-center gap-2">
            <div class="relative min-w-[200px] flex-1">
              <input
                type="search"
                class="w-full rounded-md border border-gray-200 px-3 py-1.5 text-[11px] text-gray-700 shadow-sm outline-none ring-1 ring-transparent transition focus:border-gray-300 focus:ring-gray-200"
                placeholder="Search agent, type, payload"
                .value=${this.eventFilterText}
                @input=${this.handleEventFilterInput}
              />
            </div>
            <select
              class="w-40 rounded-md border border-gray-200 bg-white px-2 py-1.5 text-[11px] text-gray-700 shadow-sm outline-none transition focus:border-gray-300 focus:ring-2 focus:ring-gray-200"
              .value=${this.eventTypeFilter}
              @change=${this.handleEventTypeChange}
            >
              <option value="all">All event types</option>
              ${T.map(e=>(0,l.dy)`<option value=${e}>
                    ${e.toLowerCase().replace(/_/g," ")}
                  </option>`)}
            </select>
            <div class="flex items-center gap-1 text-[11px]">
              <button
                type="button"
                class="tooltip-target flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                title="Reset filters"
                data-tooltip="Reset filters"
                aria-label="Reset filters"
                @click=${this.resetEventFilters}
                ?disabled=${!this.eventFilterText&&"all"===this.eventTypeFilter}
              >
                ${this.renderIcon("RotateCw")}
              </button>
              <button
                type="button"
                class="tooltip-target flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                title="Export JSON"
                data-tooltip="Export JSON"
                aria-label="Export JSON"
                @click=${()=>this.exportEvents(t)}
                ?disabled=${0===t.length}
              >
                ${this.renderIcon("Download")}
              </button>
              <button
                type="button"
                class="tooltip-target flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                title="Clear events"
                data-tooltip="Clear events"
                aria-label="Clear events"
                @click=${this.handleClearEvents}
                ?disabled=${0===e.length}
              >
                ${this.renderIcon("Trash2")}
              </button>
            </div>
          </div>
          <div class="text-[11px] text-gray-500">
            Showing ${t.length} of
            ${e.length}${"all-agents"===this.selectedContext?"":` for ${i}`}
          </div>
        </div>
        <div class="relative h-full w-full overflow-y-auto overflow-x-hidden">
          <table class="w-full table-fixed border-collapse text-xs box-border">
            <colgroup>
              <col style="width:${this.evtColWidths[0]}px" />
              <col style="width:${this.evtColWidths[1]}px" />
              <col style="width:${this.evtColWidths[2]}px" />
              <col />
            </colgroup>
            <thead class="sticky top-0 z-10">
              <tr class="bg-white">
                ${["Agent","Time","Event Type"].map((e,t)=>(0,l.dy)` <th
                      class="border-b border-gray-200 bg-white px-3 py-2 text-left font-medium text-gray-900"
                      style="position:relative;overflow:hidden;"
                    >
                      ${e}
                      <div
                        style="position:absolute;top:0;right:0;width:5px;height:100%;cursor:col-resize;user-select:none;background:transparent;"
                        @pointerdown=${e=>this._onEvtColResizeStart(e,t)}
                        @pointermove=${e=>this._onEvtColResizeMove(e)}
                        @pointerup=${()=>this._onEvtColResizeEnd()}
                        @pointercancel=${()=>this._onEvtColResizeEnd()}
                      ></div>
                    </th>`)}
                <th
                  class="border-b border-gray-200 bg-white px-3 py-2 text-left font-medium text-gray-900"
                >
                  AG-UI Event
                </th>
              </tr>
            </thead>
            <tbody>
              ${t.map((e,t)=>{let i=this.getEventBadgeClasses(e.type),n=this.extractEventFromPayload(e.payload),s=this.stringifyPayload(n,!1)||"—",r=this.stringifyPayload(n,!0)||s,a=this.expandedRows.has(e.id);return(0,l.dy)`
                  <tr
                    class="${t%2==0?"bg-white":"bg-gray-50/50"} cursor-pointer transition hover:bg-blue-50/50"
                    @click=${()=>this.toggleRowExpansion(e.id)}
                  >
                    <td
                      class="border-l border-r border-b border-gray-200 px-3 py-2"
                    >
                      <span class="font-mono text-[11px] text-gray-600"
                        >${e.agentId}</span
                      >
                    </td>
                    <td
                      class="border-r border-b border-gray-200 px-3 py-2 font-mono text-[11px] text-gray-600"
                    >
                      <span title=${new Date(e.timestamp).toLocaleString()}>
                        ${new Date(e.timestamp).toLocaleTimeString()}
                      </span>
                    </td>
                    <td class="border-r border-b border-gray-200 px-3 py-2">
                      <span class=${i}>${e.type}</span>
                    </td>
                    <td
                      class="border-r border-b border-gray-200 px-3 py-2 font-mono text-[10px] text-gray-600 ${a?"":"truncate max-w-xs"}"
                    >
                      ${a?(0,l.dy)`
                            <div class="group relative">
                              <pre
                                class="m-0 whitespace-pre-wrap break-words text-[10px] font-mono text-gray-600"
                              >
${r}</pre
                              >
                              <button
                                class="absolute right-0 top-0 cursor-pointer rounded px-2 py-1 text-[10px] opacity-0 transition group-hover:opacity-100 ${this.copiedEvents.has(e.id)?"bg-green-100 text-green-700":"bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900"}"
                                @click=${t=>{t.stopPropagation(),this.copyToClipboard(r,e.id)}}
                              >
                                ${this.copiedEvents.has(e.id)?(0,l.dy)`
                                        <span>✓ Copied</span>
                                      `:(0,l.dy)`
                                        <span>Copy</span>
                                      `}
                              </button>
                            </div>
                          `:s}
                    </td>
                  </tr>
                `})}
            </tbody>
          </table>
        </div>
      </div>
    `}handleEventFilterInput(e){this.eventFilterText=e.target?.value??"",this.requestUpdate()}handleEventTypeChange(e){let t=e.target?.value;t&&(this.eventTypeFilter=t,this.requestUpdate())}resetEventFilters(){this.eventFilterText="",this.eventTypeFilter="all",this.requestUpdate()}_onEvtColResizeStart(e,t){e.preventDefault(),e.stopPropagation(),e.currentTarget.setPointerCapture(e.pointerId),this._evtColResize={col:t,startX:e.clientX,startW:this.evtColWidths[t]??0}}_onEvtColResizeMove(e){if(!this._evtColResize)return;let{col:t,startX:i,startW:n}=this._evtColResize;this.evtColWidths=this.evtColWidths.map((s,r)=>r===t?Math.max(40,n+(e.clientX-i)):s),this.requestUpdate()}_onEvtColResizeEnd(){this._evtColResize=null}exportEvents(e){try{let t=JSON.stringify(e,null,2),i=new Blob([t],{type:"application/json"}),n=URL.createObjectURL(i),s=document.createElement("a");s.href=n,s.download=`copilotkit-events-${Date.now()}.json`,s.click(),URL.revokeObjectURL(n)}catch(e){console.error("Failed to export events",e)}}renderAgentsView(){if("all-agents"===this.selectedContext)return(0,l.dy)`
        <div
          class="flex h-full items-center justify-center px-4 py-8 text-center"
        >
          <div class="max-w-md">
            <div
              class="mb-3 flex justify-center text-gray-300 [&>svg]:!h-8 [&>svg]:!w-8"
            >
              ${this.renderIcon("Bot")}
            </div>
            <p class="text-sm text-gray-600">No agent selected</p>
            <p class="mt-2 text-xs text-gray-500">
              Select an agent from the dropdown above to view details.
            </p>
          </div>
        </div>
      `;let e=this.selectedContext,t=this.getAgentStatus(e),i=this.getAgentStats(e),n=this.getLatestStateForAgent(e),s=this.getLatestMessagesForAgent(e);return(0,l.dy)`
      <div class="flex flex-col gap-4 p-4 overflow-auto">
        <!-- Agent Overview Card -->
        <div class="rounded-lg border border-gray-200 bg-white p-4">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div
                class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 cpk-agent-icon"
              >
                ${this.renderIcon("Bot")}
              </div>
              <div>
                <h3 class="font-semibold text-sm text-gray-900">${e}</h3>
                <span
                  class="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${({running:"bg-emerald-50 text-emerald-700",idle:"bg-gray-100 text-gray-600",error:"bg-rose-50 text-rose-700"})[t]} relative -translate-y-[2px]"
                >
                  <span
                    class="h-1.5 w-1.5 rounded-full ${"running"===t?"bg-emerald-500 animate-pulse":"error"===t?"bg-rose-500":"bg-gray-400"}"
                  ></span>
                  ${t.charAt(0).toUpperCase()+t.slice(1)}
                </span>
              </div>
            </div>
            ${i.lastActivity?(0,l.dy)`<span class="text-xs text-gray-500"
                  >Last activity:
                  ${new Date(i.lastActivity).toLocaleTimeString()}</span
                >`:l.Ld}
          </div>
          <div class="grid grid-cols-2 gap-4 md:grid-cols-4">
            <button
              type="button"
              class="rounded-md bg-gray-50 px-3 py-2 text-left transition hover:bg-gray-100 cursor-pointer overflow-hidden cpk-stat-card"
              @click=${()=>this.handleMenuSelect("ag-ui-events")}
              title="View all events in AG-UI Events"
            >
              <div class="truncate whitespace-nowrap text-xs text-gray-600">
                Total Events
              </div>
              <div class="text-lg font-semibold text-gray-900">
                ${i.totalEvents}
              </div>
            </button>
            <div
              class="rounded-md bg-gray-50 px-3 py-2 overflow-hidden cpk-stat-card"
            >
              <div class="truncate whitespace-nowrap text-xs text-gray-600">
                Messages
              </div>
              <div class="text-lg font-semibold text-gray-900">
                ${i.messages}
              </div>
            </div>
            <div
              class="rounded-md bg-gray-50 px-3 py-2 overflow-hidden cpk-stat-card"
            >
              <div class="truncate whitespace-nowrap text-xs text-gray-600">
                Tool Calls
              </div>
              <div class="text-lg font-semibold text-gray-900">
                ${i.toolCalls}
              </div>
            </div>
            <div
              class="rounded-md bg-gray-50 px-3 py-2 overflow-hidden cpk-stat-card"
            >
              <div class="truncate whitespace-nowrap text-xs text-gray-600">
                Errors
              </div>
              <div class="text-lg font-semibold text-gray-900">
                ${i.errors}
              </div>
            </div>
          </div>
        </div>

        <!-- Current State Section -->
        <div class="cpk-section-card">
          <div class="cpk-section-header">
            <h4>Current State</h4>
          </div>
          <div class="overflow-auto p-4">
            ${this.hasRenderableState(n)?(0,l.dy)`
                  <pre
                    class="overflow-auto rounded-md bg-gray-50 p-3 text-xs text-gray-800 max-h-64"
                  ><code>${this.formatStateForDisplay(n)}</code></pre>
                `:(0,l.dy)`
                  <div
                    class="flex h-12 items-center justify-center text-xs text-gray-500"
                  >
                    <div class="flex items-center gap-2 text-gray-500">
                      <span class="text-lg text-gray-400"
                        >${this.renderIcon("Database")}</span
                      >
                      <span>State is empty</span>
                    </div>
                  </div>
                `}
          </div>
        </div>

        <!-- Current Messages Section -->
        <div class="cpk-section-card">
          <div class="cpk-section-header">
            <h4>Current Messages</h4>
          </div>
          <div class="overflow-auto">
            ${s&&s.length>0?(0,l.dy)`
                  <div class="w-full text-xs">
                    <div class="flex bg-gray-50">
                      <div
                        class="w-40 shrink-0 px-4 py-2 font-medium text-gray-700"
                      >
                        Role
                      </div>
                      <div class="flex-1 px-4 py-2 font-medium text-gray-700">
                        Content
                      </div>
                    </div>
                    <div class="divide-y divide-gray-200">
                      ${s.map(e=>{let t=e.role||"unknown",i={user:"bg-blue-100 text-blue-800",assistant:"bg-green-100 text-green-800",system:"bg-gray-100 text-gray-800",tool:"bg-amber-100 text-amber-800",unknown:"bg-gray-100 text-gray-600"},n=e.contentText??"",s=e.toolCalls??[],r=n.trim().length>0,a=s.length>0?"Invoked tool call":"—";return(0,l.dy)`
                          <div class="flex items-start">
                            <div class="w-40 shrink-0 px-4 py-2">
                              <span
                                class="inline-flex rounded px-2 py-0.5 text-[10px] font-medium ${i[t]||i.unknown}"
                              >
                                ${t}
                              </span>
                            </div>
                            <div class="flex-1 px-4 py-2">
                              ${r?(0,l.dy)`<div
                                    class="whitespace-pre-line break-words text-gray-700"
                                  >
                                    ${n}
                                  </div>`:(0,l.dy)`<div class="italic text-gray-400">
                                    ${a}
                                  </div>`}
                              ${"assistant"===t&&s.length>0?this.renderToolCallDetails(s):l.Ld}
                            </div>
                          </div>
                        `})}
                    </div>
                  </div>
                `:(0,l.dy)`
                  <div
                    class="flex h-12 items-center justify-center text-xs text-gray-500"
                  >
                    <div class="flex items-center gap-2 text-gray-500">
                      <span class="text-lg text-gray-400"
                        >${this.renderIcon("MessageSquare")}</span
                      >
                      <span>No messages available</span>
                    </div>
                  </div>
                `}
          </div>
        </div>
      </div>
    `}renderContextDropdown(){let e="agents"===this.selectedMenu?this.contextOptions.filter(e=>"all-agents"!==e.key):this.contextOptions,t=e.find(e=>e.key===this.selectedContext)?.label??"";return(0,l.dy)`
      <div
        class="relative z-40 min-w-0 flex-1"
        data-context-dropdown-root="true"
      >
        <button
          type="button"
          class="relative z-40 flex w-full min-w-0 max-w-[240px] items-center gap-1.5 rounded-md border border-gray-200 px-2 py-1 text-xs font-medium text-gray-700 transition hover:border-gray-300 hover:bg-gray-50"
          @pointerdown=${this.handleContextDropdownToggle}
        >
          <span class="truncate flex-1 text-left">${t}</span>
          <span class="shrink-0 text-gray-400"
            >${this.renderIcon("ChevronDown")}</span
          >
        </button>
        ${this.contextMenuOpen?(0,l.dy)`
              <div
                class="absolute left-0 z-50 mt-1.5 w-40 rounded-md border border-gray-200 bg-white py-1 shadow-md ring-1 ring-black/5"
                data-context-dropdown-root="true"
              >
                ${e.map(e=>(0,l.dy)`
                    <button
                      type="button"
                      class="flex w-full items-center justify-between px-3 py-1.5 text-left text-xs transition hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
                      data-context-dropdown-root="true"
                      @click=${()=>this.handleContextOptionSelect(e.key)}
                    >
                      <span
                        class="truncate ${e.key===this.selectedContext?"text-gray-900 font-medium":"text-gray-600"}"
                        >${e.label}</span
                      >
                      ${e.key===this.selectedContext?(0,l.dy)`<span class="text-gray-500"
                            >${this.renderIcon("Check")}</span
                          >`:l.Ld}
                    </button>
                  `)}
              </div>
            `:l.Ld}
      </div>
    `}handleMenuSelect(e){if("settings"!==e&&!this.menuItems.some(t=>t.key===e))return;let t=this.selectedMenu;if(this.selectedMenu=e,"agents"===e&&"all-agents"===this.selectedContext){let e=this.contextOptions.filter(e=>"all-agents"!==e.key);if(e.length>0){let t=e.reduce((e,t)=>{let i=this.getAgentStats(t.key).lastActivity??-1;return null===e||i>e.ts?{key:t.key,ts:i}:e},null);this.selectedContext=t?t.key:e[0].key}}"agents"===t&&"agents"!==e&&this.contextOptions.filter(e=>"all-agents"!==e.key).length>1&&(this.selectedContext="all-agents"),"threads"===e&&("threads"===t||this.core?.telemetryDisabled||(0,d.SU)(this.getThreadsTelemetryProps()),this.autoSelectLatestThread()),"memories"!==e||(this.ensureMemorySubscription(),"memories"===t||this.core?.telemetryDisabled||(0,d.uL)(this.getMemoriesTelemetryProps())),("ag-ui-events"===e||"agents"===e)&&requestAnimationFrame(()=>{let e=this.shadowRoot?.getElementById("cpk-main-scroll");e&&(e.scrollTop=0)}),this.contextMenuOpen=!1,this.persistState(),this.requestUpdate()}handleContextDropdownToggle(e){e.preventDefault(),e.stopPropagation(),this.contextMenuOpen=!this.contextMenuOpen,this.requestUpdate()}handleContextOptionSelect(e){this.contextOptions.some(t=>t.key===e)&&(this.selectedContext!==e&&(this.selectedContext=e,this.expandedRows.clear()),this.contextMenuOpen=!1,this.persistState(),this.requestUpdate())}renderToolsView(){if(!this._core)return(0,l.dy)`
        <div
          class="flex h-full items-center justify-center px-4 py-8 text-xs text-gray-500"
        >
          No core instance available
        </div>
      `;this.refreshToolsSnapshot();let e=this.cachedTools;return 0===e.length?(0,l.dy)`
        <div
          class="flex h-full items-center justify-center px-4 py-8 text-center"
        >
          <div class="max-w-md">
            <div
              class="mb-3 flex justify-center text-gray-300 [&>svg]:!h-8 [&>svg]:!w-8"
            >
              ${this.renderIcon("Hammer")}
            </div>
            <p class="text-sm text-gray-600">No tools available</p>
            <p class="mt-2 text-xs text-gray-500">
              Tools will appear here once agents are configured with tool
              handlers or renderers.
            </p>
          </div>
        </div>
      `:(0,l.dy)`
      <div class="flex h-full flex-col overflow-hidden">
        <div class="overflow-auto p-4">
          <div class="space-y-3">
            ${("all-agents"===this.selectedContext?e:e.filter(e=>!e.agentId||e.agentId===this.selectedContext)).map(e=>this.renderToolCard(e))}
          </div>
        </div>
      </div>
    `}extractToolsFromAgents(){if(!this._core)return[];let e=[];for(let t of this._core.tools??[])e.push({agentId:t.agentId??"",name:t.name,description:t.description,parameters:t.parameters,type:"handler"});for(let[t,i]of Object.entries(this._core.agents)){if(!i)continue;let n=i.toolHandlers;if(n&&"object"==typeof n)for(let[i,s]of Object.entries(n))s&&"object"==typeof s&&e.push({agentId:t,name:i,description:"string"==typeof s.description&&s.description||s.tool?.description,parameters:s.parameters??s.tool?.parameters,type:"handler"});let s=i.toolRenderers;if(s&&"object"==typeof s)for(let[i,n]of Object.entries(s))!e.some(e=>e.agentId===t&&e.name===i)&&n&&"object"==typeof n&&e.push({agentId:t,name:i,description:"string"==typeof n.description&&n.description||n.tool?.description,parameters:n.parameters??n.tool?.parameters,type:"renderer"})}return e.sort((e,t)=>{let i=e.agentId.localeCompare(t.agentId);return 0!==i?i:e.name.localeCompare(t.name)})}renderToolCard(e){let t=this.expandedTools.has(`${e.agentId}:${e.name}`),i=this.extractSchemaInfo(e.parameters);return(0,l.dy)`
      <div class="rounded-lg border border-gray-200 bg-white overflow-hidden">
        <button
          type="button"
          class="w-full px-4 py-3 text-left transition hover:bg-gray-50"
          @click=${()=>this.toggleToolExpansion(`${e.agentId}:${e.name}`)}
        >
          <div class="flex items-start justify-between gap-3">
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1">
                <span class="font-mono text-sm font-semibold text-gray-900"
                  >${e.name}</span
                >
                <span
                  class="inline-flex items-center rounded-sm border px-1.5 py-0.5 text-[10px] font-medium ${({handler:"bg-blue-50 text-blue-700 border-blue-200",renderer:"bg-purple-50 text-purple-700 border-purple-200"})[e.type]}"
                >
                  ${e.type}
                </span>
              </div>
              <div class="flex items-center gap-2 text-xs text-gray-500">
                <span class="flex items-center gap-1">
                  ${this.renderIcon("Bot")}
                  <span class="font-mono">${e.agentId}</span>
                </span>
                ${i.properties.length>0?(0,l.dy)`
                      <span class="text-gray-300">•</span>
                      <span
                        >${i.properties.length}
                        parameter${1!==i.properties.length?"s":""}</span
                      >
                    `:l.Ld}
              </div>
              ${e.description?(0,l.dy)`<p class="mt-2 text-xs text-gray-600">
                    ${e.description}
                  </p>`:l.Ld}
            </div>
            <span
              class="shrink-0 text-gray-400 transition ${t?"rotate-180":""}"
            >
              ${this.renderIcon("ChevronDown")}
            </span>
          </div>
        </button>

        ${t?(0,l.dy)`
              <div class="border-t border-gray-200 bg-gray-50/50 px-4 py-3">
                ${i.properties.length>0?(0,l.dy)`
                      <h5 class="mb-3 text-xs font-semibold text-gray-700">
                        Parameters
                      </h5>
                      <div class="space-y-3">
                        ${i.properties.map(e=>(0,l.dy)`
                            <div
                              class="rounded-md border border-gray-200 bg-white p-3"
                            >
                              <div
                                class="flex items-start justify-between gap-2 mb-1"
                              >
                                <span
                                  class="font-mono text-xs font-medium text-gray-900"
                                  >${e.name}</span
                                >
                                <div class="flex items-center gap-1.5 shrink-0">
                                  ${e.required?(0,l.dy)`
                                          <span
                                            class="text-[9px] rounded border border-rose-200 bg-rose-50 px-1 py-0.5 font-medium text-rose-700"
                                            >required</span
                                          >
                                        `:(0,l.dy)`
                                          <span
                                            class="text-[9px] rounded border border-gray-200 bg-gray-50 px-1 py-0.5 font-medium text-gray-600"
                                            >optional</span
                                          >
                                        `}
                                  ${e.type?(0,l.dy)`<span
                                        class="text-[9px] rounded border border-gray-200 bg-gray-50 px-1 py-0.5 font-mono text-gray-600"
                                        >${e.type}</span
                                      >`:l.Ld}
                                </div>
                              </div>
                              ${e.description?(0,l.dy)`<p class="mt-1 text-xs text-gray-600">
                                    ${e.description}
                                  </p>`:l.Ld}
                              ${void 0!==e.defaultValue?(0,l.dy)`
                                    <div
                                      class="mt-2 flex items-center gap-1.5 text-[10px] text-gray-500"
                                    >
                                      <span>Default:</span>
                                      <code
                                        class="rounded bg-gray-100 px-1 py-0.5 font-mono"
                                        >${JSON.stringify(e.defaultValue)}</code
                                      >
                                    </div>
                                  `:l.Ld}
                              ${e.enum&&e.enum.length>0?(0,l.dy)`
                                    <div class="mt-2">
                                      <span class="text-[10px] text-gray-500"
                                        >Allowed values:</span
                                      >
                                      <div class="mt-1 flex flex-wrap gap-1">
                                        ${e.enum.map(e=>(0,l.dy)`
                                            <code
                                              class="rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[10px] font-mono text-gray-700"
                                              >${JSON.stringify(e)}</code
                                            >
                                          `)}
                                      </div>
                                    </div>
                                  `:l.Ld}
                            </div>
                          `)}
                      </div>
                    `:(0,l.dy)`
                        <div class="flex items-center justify-center py-4 text-xs text-gray-500">
                          <span>No parameters defined</span>
                        </div>
                      `}
              </div>
            `:l.Ld}
      </div>
    `}extractSchemaInfo(e){let t={properties:[]};if(!e||"object"!=typeof e)return t;let i=e._def;if(i&&"object"==typeof i){if("ZodObject"===i.typeName){let e=i.shape,n="function"==typeof e?e():e;if(!n||"object"!=typeof n)return t;let s=new Set;for(let[e,r]of("strict"!==i.unknownKeys&&i.catchall||Object.keys(n||{}).forEach(e=>{let t=n[e];t?._def&&!this.isZodOptional(t)&&s.add(e)}),Object.entries(n||{}))){let i=this.extractZodFieldInfo(r);t.properties.push({name:e,type:i.type,description:i.description,required:s.has(e),defaultValue:i.defaultValue,enum:i.enum})}}}else if("object"===e.type&&e.properties){let i=e.properties,n=new Set(Array.isArray(e.required)?e.required:[]);for(let[e,s]of Object.entries(i??{}))t.properties.push({name:e,type:s.type,description:"string"==typeof s.description?s.description:void 0,required:n.has(e),defaultValue:s.default,enum:Array.isArray(s.enum)?s.enum:void 0})}return t}isZodOptional(e){if(!e?._def)return!1;let t=e._def;return"ZodOptional"===t.typeName||"ZodNullable"===t.typeName||void 0!==t.defaultValue}extractZodFieldInfo(e){let t={};if(!e?._def)return t;let i=e,n=i._def;for(;("ZodOptional"===n.typeName||"ZodNullable"===n.typeName||"ZodDefault"===n.typeName)&&("ZodDefault"===n.typeName&&void 0!==n.defaultValue&&(t.defaultValue="function"==typeof n.defaultValue?n.defaultValue():n.defaultValue),i=n.innerType??i,i?._def);)n=i._def;t.description="string"==typeof n.description?n.description:void 0;let s="string"==typeof n.typeName?n.typeName:void 0;return t.type=s?({ZodString:"string",ZodNumber:"number",ZodBoolean:"boolean",ZodArray:"array",ZodObject:"object",ZodEnum:"enum",ZodLiteral:"literal",ZodUnion:"union",ZodAny:"any",ZodUnknown:"unknown"})[s]||s.replace("Zod","").toLowerCase():void 0,"ZodEnum"===s&&Array.isArray(n.values)?t.enum=n.values:"ZodLiteral"===s&&void 0!==n.value&&(t.enum=[n.value]),t}toggleToolExpansion(e){this.expandedTools.has(e)?this.expandedTools.delete(e):this.expandedTools.add(e),this.requestUpdate()}renderContextView(){let e=Object.entries(this.contextStore);return 0===e.length?(0,l.dy)`
        <div
          class="flex h-full items-center justify-center px-4 py-8 text-center"
        >
          <div class="max-w-md">
            <div
              class="mb-3 flex justify-center text-gray-300 [&>svg]:!h-8 [&>svg]:!w-8"
            >
              ${this.renderIcon("FileText")}
            </div>
            <p class="text-sm text-gray-600">No context available</p>
            <p class="mt-2 text-xs text-gray-500">
              Context will appear here once added to CopilotKit.
            </p>
          </div>
        </div>
      `:(0,l.dy)`
      <div class="flex h-full flex-col overflow-hidden">
        <div class="overflow-auto p-4">
          <div class="space-y-3">
            ${e.map(([e,t])=>this.renderContextCard(e,t))}
          </div>
        </div>
      </div>
    `}renderContextCard(e,t){let i=this.expandedContextItems.has(e),n=this.getContextValuePreview(t.value),s=void 0!==t.value&&null!==t.value;return(0,l.dy)`
      <div class="rounded-lg border border-gray-200 bg-white overflow-hidden">
        <button
          type="button"
          class="w-full px-4 py-3 text-left transition hover:bg-gray-50"
          @click=${()=>this.toggleContextExpansion(e)}
        >
          <div class="flex items-start justify-between gap-3">
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 mb-1">${t.description?.trim()||e}</p>
              <div class="flex items-center gap-2 text-xs text-gray-500">
                <span
                  class="font-mono truncate inline-block align-middle"
                  style="max-width: 180px;"
                  >${e}</span
                >
                ${s?(0,l.dy)`
                      <span class="text-gray-300">•</span>
                      <span class="truncate">${n}</span>
                    `:l.Ld}
              </div>
            </div>
            <span
              class="shrink-0 text-gray-400 transition ${i?"rotate-180":""}"
            >
              ${this.renderIcon("ChevronDown")}
            </span>
          </div>
        </button>

        ${i?(0,l.dy)`
              <div class="border-t border-gray-200 bg-gray-50/50 px-4 py-3">
                <div class="mb-3">
                  <h5 class="mb-1 text-xs font-semibold text-gray-700">ID</h5>
                  <code
                    class="font-mono text-xs font-medium text-gray-800 flex-1 truncate min-w-0"
                    >${e}</code
                  >
                  <button
                    type="button"
                    class="cpk-copy-btn"
                    @click=${t=>{t.stopPropagation(),this.copyContextValue(e,`${e}:id`)}}
                  >
                    ${this.copiedContextItems.has(`${e}:id`)?"✓":"Copy"}
                  </button>
                </div>
                ${s?(0,l.dy)`
                      <div class="mb-2 flex items-center justify-between gap-2">
                        <h5 class="text-xs font-semibold text-gray-700">
                          Value
                        </h5>
                        <button
                          type="button"
                          class="cpk-copy-btn"
                          @click=${i=>{i.stopPropagation(),this.copyContextValue(t.value,e)}}
                        >
                          ${this.copiedContextItems.has(e)?"Copied":"Copy JSON"}
                        </button>
                      </div>
                      <pre
                        style="
                          margin: 0;
                          max-height: 180px;
                          overflow: auto;
                          white-space: pre-wrap;
                          word-break: break-word;
                          border-radius: 6px;
                          border: 1px solid #eeeef4;
                          background: #f7f7f9;
                          padding: 10px;
                          font-size: 11px;
                          line-height: 1.5;
                          color: #2d2d30;
                        "
                      >${this.formatContextValue(t.value)}</pre>
                    `:(0,l.dy)`
                        <div class="flex items-center justify-center py-4 text-xs text-gray-500">
                          <span>No value available</span>
                        </div>
                      `}
              </div>
            `:l.Ld}
      </div>
    `}getContextValuePreview(e){if(null==e)return"—";if("string"==typeof e)return e.length>50?`${e.slice(0,50)}...`:e;if("number"==typeof e||"boolean"==typeof e)return String(e);if(Array.isArray(e))return`Array(${e.length})`;if("object"==typeof e){let t=Object.keys(e);return`Object with ${t.length} key${1!==t.length?"s":""}`}return"function"==typeof e?"Function":String(e)}formatContextValue(e){if(void 0===e)return"undefined";if(null===e)return"null";if("function"==typeof e)return e.toString();try{return JSON.stringify(e,null,2)}catch{return String(e)}}async copyContextValue(e,t){if("undefined"==typeof navigator||!navigator.clipboard?.writeText){console.warn("Clipboard API is not available in this environment.");return}let i=this.formatContextValue(e);try{await navigator.clipboard.writeText(i),this.copiedContextItems.add(t),this.requestUpdate(),setTimeout(()=>{this.copiedContextItems.delete(t),this.requestUpdate()},1500)}catch(e){console.error("Failed to copy context value:",e)}}toggleContextExpansion(e){this.expandedContextItems.has(e)?this.expandedContextItems.delete(e):this.expandedContextItems.add(e),this.requestUpdate()}toggleRowExpansion(e){let t=window.getSelection();t&&t.toString().length>0||(this.expandedRows.has(e)?this.expandedRows.delete(e):this.expandedRows.add(e),this.requestUpdate())}renderAnnouncementBanner(){return this.hasUnseenAnnouncement?this.announcementLoaded||this.announcementHtml?this.announcementHtml?(0,l.dy)`<div
      class="mx-4 mt-3 mb-3 rounded-xl border border-slate-200 bg-white px-4 py-3"
    >
      <div
        class="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-900"
      >
        <span
          class="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-900 text-white shadow-sm"
        >
          ${this.renderIcon("Megaphone")}
        </span>
        <span>Announcement</span>
        <button
          class="announcement-dismiss ml-auto"
          type="button"
          @click=${this.handleDismissAnnouncement}
          aria-label="Dismiss announcement"
        >
          ${this.renderIcon("X")}
        </button>
      </div>
      <div
        class="announcement-body ${this.announcementExpanded?"announcement-body--expanded":"announcement-body--collapsed"}"
      >
        <div
          class="announcement-content"
          @click=${this.handleAnnouncementContentClick}
        >
          ${(0,h.A)(this.announcementHtml)}
        </div>
        ${this.announcementExpanded?l.Ld:(0,l.dy)`
                <div class="announcement-fade"></div>
              `}
      </div>
      <button
        class="announcement-toggle"
        type="button"
        @click=${()=>{this.announcementExpanded=!this.announcementExpanded,this.requestUpdate()}}
      >
        ${this.announcementExpanded?"Show less ↑":"Show more ↓"}
      </button>
    </div>`:l.Ld:(0,l.dy)`<div
        class="flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-800"
      >
        <span
          class="inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-900 text-white shadow-sm"
        >
          ${this.renderIcon("Megaphone")}
        </span>
        <span>Loading latest announcement…</span>
      </div>`:l.Ld}flushPendingBannerViewed(){if(!this.pendingBannerViewed||this.core?.telemetryDisabled){this.pendingBannerViewed=null;return}"connected"===this.runtimeStatus&&((0,d.qp)(this.pendingBannerViewed),this.pendingBannerViewed=null)}ensureAnnouncementLoading(){this.announcementPromise||"undefined"==typeof window||"undefined"==typeof fetch||(this.announcementPromise=this.fetchAnnouncement())}renderAnnouncementPreview(){return this.hasUnseenAnnouncement&&this.showAnnouncementPreview&&this.announcementPreviewText?(0,l.dy)`<div
      class="announcement-preview"
      data-side=${"left"===this.contextState.button.anchor.horizontal?"right":"left"}
      role="note"
      @click=${()=>this.handleAnnouncementPreviewClick()}
    >
      <span>${this.announcementPreviewText}</span>
      <button
        type="button"
        class="announcement-preview__dismiss"
        aria-label="Dismiss announcement"
        @click=${this.handleDismissAnnouncementPreview}
      >
        ${this.renderIcon("X")}
      </button>
      <span class="announcement-preview__arrow"></span>
    </div>`:l.Ld}handleAnnouncementPreviewClick(){this.showAnnouncementPreview=!1,this.openInspector()}async fetchAnnouncement(){try{let e=await fetch("https://cdn.copilotkit.ai/announcements.json",{cache:"no-cache"});if(!e.ok)throw Error(`Failed to load announcement (${e.status})`);let t=await e.json(),i="string"==typeof t?.timestamp?t.timestamp:null,n="string"==typeof t?.previewText?t.previewText:null,s="string"==typeof t?.announcement?t.announcement:null,r="string"==typeof t?.cta_label?t.cta_label:null;if(!i||!s)throw Error("Malformed announcement payload");let a=this.loadStoredAnnouncementTimestamp();this.announcementTimestamp=i,this.announcementPreviewText=n??"",this.announcementCtaLabel=r,this.hasUnseenAnnouncement=(!a||a!==i)&&!!this.announcementPreviewText,this.showAnnouncementPreview=this.hasUnseenAnnouncement,this.announcementHtml=await this.convertMarkdownToHtml(s),this.announcementLoaded=!0,this.hasUnseenAnnouncement&&!this.viewedBannerTimestamps.has(i)&&(this.viewedBannerTimestamps.add(i),this.pendingBannerViewed={banner_id:i,cta_label:r??void 0},this.flushPendingBannerViewed()),this.requestUpdate()}catch(e){console.warn("[CopilotKit Inspector] Failed to load announcement",e),this.announcementLoaded=!0,this.requestUpdate()}}async convertMarkdownToHtml(e){let t=new c.TU.Renderer;return t.link=(e,t,i)=>`<a href="${this.escapeHtmlAttr(this.isSafeAnnouncementHref(e??"")?this.appendRefParam(e??""):"#")}" target="_blank" rel="noopener"${t?` title="${this.escapeHtmlAttr(t)}"`:""}>${i}</a>`,t.html=e=>$(e),t.code=(e,t)=>{let i=(t??"").replace(/[^a-z0-9-]/gi,"");return`<div class="announcement-code"><pre><code${i?` class="language-${i}"`:""}>${$(e)}</code></pre><div class="announcement-code__copy-shield"><button type="button" class="announcement-code__copy" data-copy="${this.encodeBase64(e)}" aria-label="Copy code">Copy</button></div></div>`},c.TU.parse(e,{renderer:t,async:!1})}isSafeAnnouncementHref(e){try{let t=new URL(e,"undefined"!=typeof window?window.location.href:"https://copilotkit.ai");return"http:"===t.protocol||"https:"===t.protocol||"mailto:"===t.protocol}catch{return!1}}encodeBase64(e){if("undefined"==typeof window||"function"!=typeof window.btoa)return"";let t=new TextEncoder().encode(e),i="";for(let e of t)i+=String.fromCharCode(e);return window.btoa(i)}decodeBase64(e){if("undefined"==typeof window||"function"!=typeof window.atob)return"";let t=window.atob(e),i=new Uint8Array(t.length);for(let e=0;e<t.length;e++)i[e]=t.charCodeAt(e);return new TextDecoder().decode(i)}appendRefParam(e,t="cpk-inspector"){try{let i=e.startsWith("/")&&!e.startsWith("//"),n=new URL(e,"undefined"!=typeof window?window.location.href:"https://copilotkit.ai");if(n.searchParams.has("ref")||n.searchParams.append("ref",t),!n.searchParams.has("posthog_distinct_id")&&!this.core?.telemetryDisabled&&this.isCopilotKitDestination(n)){let e=(0,d.Dq)();e&&n.searchParams.append("posthog_distinct_id",e)}if(i)return`${n.pathname}${n.search}${n.hash}`;return n.toString()}catch{return e}}isCopilotKitDestination(e){let t=e.hostname.toLowerCase();return"copilotkit.ai"===t||t.endsWith(".copilotkit.ai")}escapeHtmlAttr(e){return $(e).replace(/"/g,"&quot;").replace(/'/g,"&#39;")}loadStoredAnnouncementTimestamp(){if("undefined"==typeof window||!window.localStorage)return null;try{let e=window.localStorage.getItem(x);if(!e)return null;let t=JSON.parse(e);if(t&&"string"==typeof t.timestamp)return t.timestamp}catch{}return null}persistAnnouncementTimestamp(e){if("undefined"!=typeof window&&window.localStorage)try{let t=JSON.stringify({timestamp:e});window.localStorage.setItem(x,t)}catch{}}markAnnouncementSeen(){if(this.hasUnseenAnnouncement=!1,this.showAnnouncementPreview=!1,!this.announcementTimestamp){this.announcementPromise&&!this.announcementLoaded&&this.announcementPromise.then(()=>this.markAnnouncementSeen()).catch(()=>void 0),this.requestUpdate();return}this.persistAnnouncementTimestamp(this.announcementTimestamp),this.requestUpdate()}};function O(){customElements.get(m)||customElements.define(m,L)}O()}}]);