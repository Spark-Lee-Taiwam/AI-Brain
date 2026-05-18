from fastapi import APIRouter, Depends
from sqlmodel import Session, select
from ...db import get_session
from ...models.task import Task
from ..services.ai_engine import ai_engine
from datetime import datetime, timedelta

router = APIRouter(prefix="/reports", tags=["reports"])

@router.get("/weekly")
def get_weekly_report(session: Session = Depends(get_session)):
    # 1. Get tasks from the last 7 days
    seven_days_ago = datetime.now() - timedelta(days=7)
    statement = select(Task).where(Task.created_at >= seven_days_ago)
    tasks = session.exec(statement).all()

    # 2. Summarize tasks into text
    task_summary = "\n".join([f"- [{t.status}] {t.content} (Priority: {t.priority})" for t in tasks])

    # 3. Use AI to generate report
    prompt = f"""
    請根據以下這週的任務清單生成一份工作週報（Markdown 格式）：
    
    任務清單：
    {task_summary}
    
    報告應包含：
    1. 關鍵成果總結
    2. 已完成事項
    3. 待處理事項與建議
    """
    
    response = ai_engine.llm.invoke(prompt)
    return {"report": response.content}
